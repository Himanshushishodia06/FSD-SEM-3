const bookForm = document.querySelector('#book-form');
const bookGrid = document.querySelector('#book-grid');
const searchInput = document.querySelector('#search-input');
const statusFilter = document.querySelector('#status-filter');
const formHeading = document.querySelector('#form-heading');
const submitLabel = document.querySelector('#submit-label');
const submitButton = document.querySelector('#submit-button');
const cancelEditButton = document.querySelector('#cancel-edit');
const toast = document.querySelector('#toast');
const networkMessage = document.querySelector('#network-message');

let books = [];
let editingBookId = null;
let toastTimeout;

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
        const entities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };
        return entities[character];
    });
}

async function requestJson(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            ...(options.body ? { 'Content-Type': 'application/json' } : {}),
            ...options.headers
        }
    });

    let data;
    try {
        data = await response.json();
    } catch {
        throw new Error('The server returned an unreadable response.');
    }

    if (!response.ok) {
        throw new Error(data.error || `Request failed with status ${response.status}.`);
    }

    return data;
}

function showToast(message, type = 'success') {
    window.clearTimeout(toastTimeout);
    toast.textContent = message;
    toast.classList.toggle('error', type === 'error');
    toast.hidden = false;
    toastTimeout = window.setTimeout(() => {
        toast.hidden = true;
    }, 3600);
}

function renderStats() {
    document.querySelector('#total-count').textContent = books.length;
    document.querySelector('#available-count').textContent =
        books.filter((book) => book.status === 'Available').length;
    document.querySelector('#issued-count').textContent =
        books.filter((book) => book.status === 'Issued').length;
}

function renderBooks() {
    const query = searchInput.value.trim().toLowerCase();
    const selectedStatus = statusFilter.value;
    const filteredBooks = books.filter((book) => {
        const matchesQuery = [book.title, book.author, book.category]
            .some((value) => value.toLowerCase().includes(query));
        const matchesStatus = selectedStatus === 'all' || book.status === selectedStatus;
        return matchesQuery && matchesStatus;
    });

    document.querySelector('#visible-count').textContent = filteredBooks.length;
    renderStats();

    if (filteredBooks.length === 0) {
        const hasBooks = books.length > 0;
        bookGrid.innerHTML = `
            <div class="empty-state">
                <strong>${hasBooks ? 'No books found' : 'Your shelf is ready'}</strong>
                <span>${hasBooks ? 'Try another search or status filter.' : 'Add a book to start your collection.'}</span>
            </div>
        `;
        return;
    }

    bookGrid.innerHTML = filteredBooks.map((book) => {
        const statusClass = book.status === 'Issued' ? 'issued' : '';
        return `
            <article class="book-card">
                <div class="book-card-top">
                    <span class="book-category">${escapeHtml(book.category)}</span>
                    <span class="status-pill ${statusClass}">${escapeHtml(book.status)}</span>
                </div>
                <h3 class="book-title">${escapeHtml(book.title)}</h3>
                <p class="book-author">by ${escapeHtml(book.author)}</p>
                <div class="book-card-bottom">
                    <span>Published ${escapeHtml(book.year)}</span>
                    <div class="book-actions">
                        <button class="icon-button" type="button" data-action="edit" data-id="${book.id}" aria-label="Edit ${escapeHtml(book.title)}" title="Edit book">✎</button>
                        <button class="icon-button delete" type="button" data-action="delete" data-id="${book.id}" aria-label="Delete ${escapeHtml(book.title)}" title="Delete book">×</button>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

async function loadBooks() {
    networkMessage.hidden = true;
    try {
        books = await requestJson('/api/books');
        renderBooks();
        return true;
    } catch (error) {
        books = [];
        renderBooks();
        networkMessage.textContent = `${error.message} Check that the server is running and try refreshing.`;
        networkMessage.hidden = false;
        showToast(error.message, 'error');
        return false;
    }
}

function resetForm() {
    editingBookId = null;
    bookForm.reset();
    formHeading.textContent = 'Add a new book';
    submitLabel.textContent = 'Add to my shelf';
    cancelEditButton.hidden = true;
}

function startEditing(book) {
    editingBookId = book.id;
    bookForm.elements.title.value = book.title;
    bookForm.elements.author.value = book.author;
    bookForm.elements.category.value = book.category;
    bookForm.elements.year.value = book.year;
    bookForm.elements.status.value = book.status;
    formHeading.textContent = 'Edit this book';
    submitLabel.textContent = 'Save changes';
    cancelEditButton.hidden = false;
    document.querySelector('.form-panel').scrollIntoView({ behavior: 'smooth', block: 'center' });
    bookForm.elements.title.focus({ preventScroll: true });
}

bookForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData(bookForm);
    const payload = {
        title: formData.get('title').trim(),
        author: formData.get('author').trim(),
        category: formData.get('category').trim(),
        year: Number(formData.get('year')),
        status: formData.get('status')
    };
    const isEditing = editingBookId !== null;
    const url = isEditing ? `/api/books/${editingBookId}` : '/api/books';

    submitButton.disabled = true;
    try {
        await requestJson(url, {
            method: isEditing ? 'PUT' : 'POST',
            body: JSON.stringify(payload)
        });
        resetForm();
        if (await loadBooks()) {
            showToast(isEditing ? 'Book details updated.' : 'A new book joined your shelf.');
        }
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        submitButton.disabled = false;
    }
});

bookGrid.addEventListener('click', async (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) {
        return;
    }

    const id = Number(button.dataset.id);
    const book = books.find((item) => item.id === id);
    if (!book) {
        return;
    }

    if (button.dataset.action === 'edit') {
        startEditing(book);
        return;
    }

    if (button.dataset.action === 'delete') {
        const confirmed = window.confirm(`Remove "${book.title}" from your library?`);
        if (!confirmed) {
            return;
        }

        button.disabled = true;
        try {
            await requestJson(`/api/books/${id}`, { method: 'DELETE' });
            if (editingBookId === id) {
                resetForm();
            }
            if (await loadBooks()) {
                showToast('Book removed from your shelf.');
            }
        } catch (error) {
            showToast(error.message, 'error');
        } finally {
            button.disabled = false;
        }
    }
});

searchInput.addEventListener('input', renderBooks);
statusFilter.addEventListener('change', renderBooks);
cancelEditButton.addEventListener('click', resetForm);

loadBooks();
