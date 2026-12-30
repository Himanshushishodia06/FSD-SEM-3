# Experiment 5: CRUD Routes in Node.js

An Express server with in-memory `items` and JSON routes for create, read, update, and delete. The initial list contains three sample items. Data is reset when the server restarts.

## Install and run

From the repository root:

```bash
cd Exp_5_CRUD_Routes_NodeJS
npm install
node Exp_5_crud_routes.js
```

The server listens at `http://localhost:3000`. Stop it with Ctrl+C after testing.

## Sample curl commands

```bash
curl -i http://localhost:3000/items
curl -i http://localhost:3000/items/1
curl -i -X POST http://localhost:3000/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Tablet","description":"Portable touchscreen device"}'
curl -i -X PUT http://localhost:3000/items/4 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Tablet","description":"Updated portable device"}'
curl -i -X DELETE http://localhost:3000/items/4
curl -i http://localhost:3000/items/999
```

Expected response bodies and status codes from the test run:

| Request | Status | Response body |
| --- | ---: | --- |
| `GET /items` | 200 | `[{"id":1,"name":"Laptop","description":"Portable computer"},{"id":2,"name":"Book","description":"Notebook for class"},{"id":3,"name":"Phone","description":"Mobile phone"}]` |
| `GET /items/1` | 200 | `{"id":1,"name":"Laptop","description":"Portable computer"}` |
| `POST /items` | 201 | `{"id":4,"name":"Tablet","description":"Portable touchscreen device"}` |
| `PUT /items/4` | 200 | `{"id":4,"name":"Updated Tablet","description":"Updated portable device"}` |
| `DELETE /items/4` | 200 | `{"message":"Item deleted successfully","item":{"id":4,"name":"Updated Tablet","description":"Updated portable device"}}` |
| `GET /items/999` | 404 | `{"error":"Item not found"}` |

## Captured terminal output

```text
Server listening at http://localhost:3000
--- GET /items ---
[{"id":1,"name":"Laptop","description":"Portable computer"},{"id":2,"name":"Book","description":"Notebook for class"},{"id":3,"name":"Phone","description":"Mobile phone"}]
HTTP_STATUS:200
--- GET /items/1 ---
{"id":1,"name":"Laptop","description":"Portable computer"}
HTTP_STATUS:200
--- POST /items ---
{"id":4,"name":"Tablet","description":"Portable touchscreen device"}
HTTP_STATUS:201
--- PUT /items/4 ---
{"id":4,"name":"Updated Tablet","description":"Updated portable device"}
HTTP_STATUS:200
--- DELETE /items/4 ---
{"message":"Item deleted successfully","item":{"id":4,"name":"Updated Tablet","description":"Updated portable device"}}
HTTP_STATUS:200
--- GET /items/999 (404 case) ---
{"error":"Item not found"}
HTTP_STATUS:404
```

The captured output is also saved in `Exp_5_output.txt`.
