const express = require('express');
const path = require('node:path');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

let books = [
    { id: 1, title: 'The Midnight Library', author: 'Matt Haig', category: 'Fiction', year: 2020, status: 'Available' },
    { id: 2, title: 'Atomic Habits', author: 'James Clear', category: 'Personal Growth', year: 2018, status: 'Issued' },
    { id: 3, title: 'The Design of Everyday Things', author: 'Don Norman', category: 'Design', year: 2013, status: 'Available' },
    { id: 4, title: 'Educated', author: 'Tara Westover', category: 'Memoir', year: 2018, status: 'Available' },
    { id: 5, title: 'Project Hail Mary', author: 'Andy Weir', category: 'Science Fiction', year: 2021, status: 'Issued' }
];
let nextBookId = books.reduce((maxId, book) => Math.max(maxId, book.id), 0) + 1;

function parseBookId(value) {
    if (!/^\d+$/.test(value)) {
        return null;
    }

    const id = Number(value);
    return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function validateBook(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return 'Request body must be a JSON object';
    }

    const requiredFields = ['title', 'author', 'category', 'year', 'status'];
    const missingFields = requiredFields.filter(
        (field) => body[field] === undefined || body[field] === null || body[field] === ''
    );

    if (missingFields.length > 0) {
        return `Missing required fields: ${missingFields.join(', ')}`;
    }

    for (const field of ['title', 'author', 'category']) {
        if (typeof body[field] !== 'string' || body[field].trim() === '') {
            return `${field} must be a non-empty string`;
        }
    }

    if (!Number.isInteger(body.year) || body.year < 0) {
        return 'year must be a non-negative integer';
    }

    if (!['Available', 'Issued'].includes(body.status)) {
        return "status must be either 'Available' or 'Issued'";
    }

    return null;
}

function readBookId(req, res) {
    const id = parseBookId(req.params.id);
    if (id === null) {
        res.status(400).json({ error: 'Book ID must be a positive integer' });
        return null;
    }

    return id;
}

app.get('/api/books', (req, res) => {
    res.status(200).json(books);
});

app.post('/api/books', (req, res) => {
    const validationError = validateBook(req.body);
    if (validationError) {
        return res.status(400).json({ error: validationError });
    }

    const book = {
        id: nextBookId++,
        title: req.body.title.trim(),
        author: req.body.author.trim(),
        category: req.body.category.trim(),
        year: req.body.year,
        status: req.body.status
    };

    books.push(book);
    return res.status(201).json(book);
});

app.put('/api/books/:id', (req, res) => {
    const id = readBookId(req, res);
    if (id === null) {
        return;
    }

    const bookIndex = books.findIndex((book) => book.id === id);
    if (bookIndex === -1) {
        return res.status(404).json({ error: `Book with ID ${id} not found` });
    }

    const validationError = validateBook(req.body);
    if (validationError) {
        return res.status(400).json({ error: validationError });
    }

    const updatedBook = {
        id,
        title: req.body.title.trim(),
        author: req.body.author.trim(),
        category: req.body.category.trim(),
        year: req.body.year,
        status: req.body.status
    };

    books[bookIndex] = updatedBook;
    return res.status(200).json(updatedBook);
});

app.delete('/api/books/:id', (req, res) => {
    const id = readBookId(req, res);
    if (id === null) {
        return;
    }

    const bookIndex = books.findIndex((book) => book.id === id);
    if (bookIndex === -1) {
        return res.status(404).json({ error: `Book with ID ${id} not found` });
    }

    const [deletedBook] = books.splice(bookIndex, 1);
    return res.status(200).json({
        message: `Book with ID ${id} deleted successfully`,
        book: deletedBook
    });
});

app.use(express.static(path.join(__dirname, 'public')));

app.use((error, req, res, next) => {
    if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
        return res.status(400).json({ error: 'Invalid JSON request body' });
    }

    return next(error);
});

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Library Management System is running at http://localhost:${port}`);
    });
}

module.exports = app;
