# Product Management REST API

A small Express.js API that keeps product data in memory. It starts with five
sample products; changes made with `POST`, `PUT`, and `DELETE` last only until
the server stops.

## Start the server

From the repository root, install dependencies and run the server:

```text
cd D:\FSD_SEM-3\Product_Management_API
npm install
node server.js
```

Alternatively, use `npm start`. The API listens on `http://localhost:3000`
(or the port specified by the `PORT` environment variable).

## Product fields and validation

Each response product contains `id` (number), `name` (string), `category`
(string), `price` (number), and `quantity` (number). IDs are assigned by the
server when creating products. `POST` and `PUT` require `name`, `category`,
`price`, and `quantity`; `PUT` replaces all four fields and keeps the ID from
the URL. Names and categories must be non-empty strings, price must be
non-negative, and quantity must be a non-negative integer.

Error responses use the JSON shape `{"error":"..."}`. A successful create
returns `201`; successful reads, updates, and deletes return `200`. Invalid
IDs or product data return `400`, and missing products/categories return
`404`.

The commands below use `curl.exe`, which works in Windows PowerShell as well
as in shells where `curl` is the curl command. Run the examples in order when
testing mutations: the `POST` creates ID `6`, which the following `PUT` and
`DELETE` use. Restart the server to restore the initial sample data.

## 1. List all products

**Request**

```text
curl.exe -i http://localhost:3000/products
```

**Expected status:** `200 OK`

**Expected JSON**

```json
[
  {"id":1,"name":"Laptop","category":"Electronics","price":999.99,"quantity":10},
  {"id":2,"name":"T-Shirt","category":"Clothing","price":19.99,"quantity":50},
  {"id":3,"name":"Headphones","category":"Electronics","price":79.99,"quantity":25},
  {"id":4,"name":"Backpack","category":"Accessories","price":49.99,"quantity":15},
  {"id":5,"name":"Watch","category":"Accessories","price":129.99,"quantity":8}
]
```

## 2. Filter by category

Category matching is case-insensitive.

**Request**

```text
curl.exe -i http://localhost:3000/products/category/eLeCtRoNiCs
```

**Expected status:** `200 OK`

**Expected JSON**

```json
[
  {"id":1,"name":"Laptop","category":"Electronics","price":999.99,"quantity":10},
  {"id":3,"name":"Headphones","category":"Electronics","price":79.99,"quantity":25}
]
```

**Not-found request**

```text
curl.exe -i http://localhost:3000/products/category/Books
```

**Expected status:** `404 Not Found`

```json
{"error":"No products found in category 'Books'"}
```

## 3. Get a product by ID

**Request**

```text
curl.exe -i http://localhost:3000/products/1
```

**Expected status:** `200 OK`

```json
{"id":1,"name":"Laptop","category":"Electronics","price":999.99,"quantity":10}
```

**Not-found request**

```text
curl.exe -i http://localhost:3000/products/99
```

**Expected status:** `404 Not Found`

```json
{"error":"Product with ID 99 not found"}
```

**Invalid-ID request**

```text
curl.exe -i http://localhost:3000/products/abc
```

**Expected status:** `400 Bad Request`

```json
{"error":"Product ID must be a positive integer"}
```

## 4. Add a product

**Request**

```text
curl.exe -i -X POST http://localhost:3000/products -H "Content-Type: application/json" --data-raw '{"name":"Wireless Mouse","category":"Accessories","price":25.99,"quantity":40}'
```

**Expected status:** `201 Created`

```json
{"id":6,"name":"Wireless Mouse","category":"Accessories","price":25.99,"quantity":40}
```

**Invalid-data request** (missing `quantity`)

```text
curl.exe -i -X POST http://localhost:3000/products -H "Content-Type: application/json" --data-raw '{"name":"Wireless Mouse","category":"Accessories","price":25.99}'
```

**Expected status:** `400 Bad Request`

```json
{"error":"quantity must be a non-negative integer"}
```

## 5. Replace a product by ID

Send all four editable fields. This request updates the product created in
step 4.

**Request**

```text
curl.exe -i -X PUT http://localhost:3000/products/6 -H "Content-Type: application/json" --data-raw '{"name":"Ergonomic Mouse","category":"Electronics","price":35.5,"quantity":30}'
```

**Expected status:** `200 OK`

```json
{"id":6,"name":"Ergonomic Mouse","category":"Electronics","price":35.5,"quantity":30}
```

**Not-found request**

```text
curl.exe -i -X PUT http://localhost:3000/products/99 -H "Content-Type: application/json" --data-raw '{"name":"Missing","category":"Accessories","price":10,"quantity":1}'
```

**Expected status:** `404 Not Found`

```json
{"error":"Product with ID 99 not found"}
```

**Invalid-data request** (negative price)

```text
curl.exe -i -X PUT http://localhost:3000/products/6 -H "Content-Type: application/json" --data-raw '{"name":"Ergonomic Mouse","category":"Electronics","price":-1,"quantity":30}'
```

**Expected status:** `400 Bad Request`

```json
{"error":"price must be a non-negative number"}
```

## 6. Delete a product by ID

**Request**

```text
curl.exe -i -X DELETE http://localhost:3000/products/6
```

**Expected status:** `200 OK`

```json
{"message":"Product with ID 6 deleted successfully"}
```

**Not-found request**

```text
curl.exe -i -X DELETE http://localhost:3000/products/99
```

**Expected status:** `404 Not Found`

```json
{"error":"Product with ID 99 not found"}
```
