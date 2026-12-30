# Experiment 9: Express and Mongoose Student REST API

This REST API performs CRUD operations on the `students` collection in the `studentDB` MongoDB database. It uses Express, Mongoose, and `dotenv`. `MONGO_URI` defaults to `mongodb://127.0.0.1:27017/studentDB`.

## Install and run

From the repository root:

```bash
cd Exp_9_Express_MongoDB_Student_REST_API
npm install
node Exp_9_server.js
```

To use a different MongoDB connection, copy `.env.example` to `.env` and set `MONGO_URI`. The `.env` file is excluded from Git.

## Sample curl requests

Create a student:

```bash
curl -i -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Experiment 9 Test","age":20,"course":"REST API","email":"exp9-test-20261230@example.com"}'
```

Retrieve all students:

```bash
curl -i http://localhost:3000/students
```

Use the `_id` returned by POST for the update and delete requests. For example:

```bash
STUDENT_ID="paste-the-returned-id-here"
curl -i -X PUT "http://localhost:3000/students/${STUDENT_ID}" \
  -H "Content-Type: application/json" \
  -d '{"age":21,"course":"Updated REST API"}'
curl -i -X DELETE "http://localhost:3000/students/${STUDENT_ID}"
```

## Expected responses

- **POST `/students`** — `201 Created`, returning the created student, including its generated `_id`.
- **GET `/students`** — `200 OK`, returning the student documents currently in the collection.
- **PUT `/students/:id`** — `200 OK`, returning the updated student.
- **DELETE `/students/:id`** — `200 OK`, returning a confirmation message and the deleted student.
- Duplicate email or validation errors return `400`; invalid IDs return `400`; valid but missing IDs return `404`.

## Actual terminal output

The following was captured by running the server and testing the routes with curl. The list includes four pre-existing sample documents in `studentDB.students`; the test student was deleted at the end.

```text
Server listening at http://localhost:3000
--- POST /students ---
{"name":"Experiment 9 Test","age":20,"course":"REST API","email":"exp9-test-20261230@example.com","_id":"6b34914b655afa3f19e27328","__v":0}
HTTP_STATUS:201
--- GET /students ---
[{"_id":"student-001","name":"Aarav Sharma","age":21,"course":"Computer Science","email":"aarav@example.com"},{"_id":"student-002","name":"Diya Patel","age":22,"course":"Data Science","email":"diya@example.com"},{"_id":"student-003","name":"Kabir Singh","age":20,"course":"Mathematics","email":"kabir@example.com"},{"_id":"student-004","name":"Meera Rao","age":24,"course":"Cybersecurity","email":"meera@example.com"},{"_id":"6b34914b655afa3f19e27328","name":"Experiment 9 Test","age":20,"course":"REST API","email":"exp9-test-20261230@example.com","__v":0}]
HTTP_STATUS:200
--- PUT /students/{id} ---
{"_id":"6b34914b655afa3f19e27328","name":"Experiment 9 Test","age":21,"course":"Updated REST API","email":"exp9-test-20261230@example.com","__v":0}
HTTP_STATUS:200
--- POST /students (duplicate email) ---
{"error":"A student with this email already exists"}
HTTP_STATUS:400
--- DELETE /students/{id} ---
{"message":"Student deleted successfully","student":{"_id":"6b34914b655afa3f19e27328","name":"Experiment 9 Test","age":21,"course":"Updated REST API","email":"exp9-test-20261230@example.com","__v":0}}
HTTP_STATUS:200
--- PUT /students/not-an-objectid ---
{"error":"Invalid student ID"}
HTTP_STATUS:400
--- DELETE /students/{missing-id} ---
{"error":"Student not found"}
HTTP_STATUS:404
```

The same captured output is saved in `Exp_9_output.txt`.
