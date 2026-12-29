# Little Library — Library Management System

A responsive book management app built with HTML, CSS, JavaScript, Node.js, and
Express. The browser UI uses the API served by the same Express process, so no
separate frontend server or CORS configuration is needed.

## Install and run

Open a terminal at the repository root and run:

```text
cd Ass_2_Library_Management_System
npm install
node server.js
```

Then open **http://localhost:3000** in a browser. The server starts with five
sample books. Data is stored in memory and resets to those samples when the
server restarts. You can also start the server with `npm start`.

## Using the interface

- The bookshelf displays the sample books as responsive cards on page load.
- Search filters by title, author, or category; the status selector filters
  available or issued books.
- Use **Add to my shelf** to create a book. The new card and summary counts
  update without reloading the page.
- Select the pencil button on a card to fill the form in edit mode. Save the
  changes or cancel to leave the book unchanged.
- Select the × button to delete a book after confirming. The summary counts
  update, and a toast confirms successful add, update, or delete actions.
- Errors appear as a visible toast; a server connection error is also shown
  above the bookshelf.

## API routes and sample responses

All endpoints return JSON. A book has this shape:

```json
{
  "id": 1,
  "title": "The Midnight Library",
  "author": "Matt Haig",
  "category": "Fiction",
  "year": 2020,
  "status": "Available"
}
```

`id` is assigned by the server. `POST` and `PUT` require `title`, `author`,
`category`, `year`, and `status`. The year must be a non-negative integer and
status must be `"Available"` or `"Issued"`. A `PUT` replaces the book fields
while retaining the ID in the URL.

### `GET /api/books` — list all books

**Request:**

```text
curl.exe -i http://localhost:3000/api/books
```

**Status:** `200 OK`

**JSON:**

```json
[
  {"id":1,"title":"The Midnight Library","author":"Matt Haig","category":"Fiction","year":2020,"status":"Available"},
  {"id":2,"title":"Atomic Habits","author":"James Clear","category":"Personal Growth","year":2018,"status":"Issued"},
  {"id":3,"title":"The Design of Everyday Things","author":"Don Norman","category":"Design","year":2013,"status":"Available"},
  {"id":4,"title":"Educated","author":"Tara Westover","category":"Memoir","year":2018,"status":"Available"},
  {"id":5,"title":"Project Hail Mary","author":"Andy Weir","category":"Science Fiction","year":2021,"status":"Issued"}
]
```

### `POST /api/books` — add a book

**Request body:**

```json
{"title":"The Creative Act","author":"Rick Rubin","category":"Art","year":2023,"status":"Available"}
```

**Request:**

```text
curl.exe -i -X POST http://localhost:3000/api/books -H "Content-Type: application/json" --data-raw '{"title":"The Creative Act","author":"Rick Rubin","category":"Art","year":2023,"status":"Available"}'
```

**Status:** `201 Created`

**JSON:**

```json
{"id":6,"title":"The Creative Act","author":"Rick Rubin","category":"Art","year":2023,"status":"Available"}
```

If fields are missing, the server returns **`400 Bad Request`**:

```json
{"error":"Missing required fields: title, author, category, year, status"}
```

### `PUT /api/books/:id` — update a book

For example, `PUT /api/books/6` with this complete request body:

```json
{"title":"The Creative Act","author":"Rick Rubin","category":"Creativity","year":2023,"status":"Issued"}
```

**Request:**

```text
curl.exe -i -X PUT http://localhost:3000/api/books/6 -H "Content-Type: application/json" --data-raw '{"title":"The Creative Act","author":"Rick Rubin","category":"Creativity","year":2023,"status":"Issued"}'
```

**Status:** `200 OK`

**JSON:**

```json
{"id":6,"title":"The Creative Act","author":"Rick Rubin","category":"Creativity","year":2023,"status":"Issued"}
```

If the ID does not exist, the server returns **`404 Not Found`**:

```json
{"error":"Book with ID 99 not found"}
```

### `DELETE /api/books/:id` — delete a book

For example, `DELETE /api/books/6`.

**Request:**

```text
curl.exe -i -X DELETE http://localhost:3000/api/books/6
```

**Status:** `200 OK`

**JSON:**

```json
{"message":"Book with ID 6 deleted successfully","book":{"id":6,"title":"The Creative Act","author":"Rick Rubin","category":"Creativity","year":2023,"status":"Issued"}}
```

If the ID does not exist, the server returns **`404 Not Found`**:

```json
{"error":"Book with ID 99 not found"}
```

Invalid IDs and invalid/missing book fields return **`400 Bad Request`** with
an `error` property. For example:

```json
{"error":"Book ID must be a positive integer"}
```
