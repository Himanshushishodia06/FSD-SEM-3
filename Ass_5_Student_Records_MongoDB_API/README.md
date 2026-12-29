# Student Records REST API

A persistent student management API built with Node.js, Express, Mongoose, and
MongoDB. The project uses an MVC structure; students are stored in MongoDB and
remain available after the server restarts.

## Requirements

- Node.js 20.19 or newer
- A running local MongoDB server, or a MongoDB Atlas cluster

## Local MongoDB setup

Install MongoDB Community Server and make sure `mongod` is on your `PATH`.
On Windows, create a data directory and start MongoDB in a separate terminal:

```powershell
New-Item -ItemType Directory -Force C:\data\db
mongod --dbpath C:\data\db
```

The supplied `.env` uses:

```text
MONGO_URI=mongodb://127.0.0.1:27017/student_records_db
PORT=3000
```

MongoDB creates the `student_records_db` database when the first student is
inserted.

## MongoDB Atlas setup

1. Create an Atlas cluster and a database user.
2. Allow your machine's IP address in the Atlas network access settings.
3. Copy `.env.example` to `.env` and replace `MONGO_URI` with your Atlas
   connection string, for example:

   ```text
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/student_records_db?retryWrites=true&w=majority
   PORT=3000
   ```

   Replace the placeholders with your Atlas values. Do not commit `.env`;
   `.gitignore` excludes it.

## Install and run

From the repository root:

```text
cd Ass_5_Student_Records_MongoDB_API
npm install
node server.js
```

Alternatively, run `npm start`. The API is available at
**http://localhost:3000/students**.

## Student fields

Each student document contains MongoDB-generated `_id`, `name`, `email`,
`age`, `course`, `enrollmentDate`, and Mongoose `__v`. Names, emails, and
courses are trimmed; emails are stored in lowercase and must be unique; age
must be at least 18; `enrollmentDate` defaults to the current date.

In the examples below, `GENERATED_OBJECT_ID` stands for the 24-character
`_id` returned by MongoDB, and `GENERATED_ISO_DATE` stands for the generated
enrollment timestamp. Replace `YOUR_STUDENT_ID` in later requests with the
actual `_id` returned from the create request.

## API requests and expected responses

### 1. `POST /students` — create a student

**Request**

```text
curl.exe -i -X POST http://localhost:3000/students -H "Content-Type: application/json" --data-raw '{"name":"Sam Rivera","email":"sam.rivera@example.com","age":21,"course":"Computer Science"}'
```

**Expected status:** `201 Created`

**Expected JSON** (MongoDB-generated values shown as placeholders):

```json
{
  "_id": "GENERATED_OBJECT_ID",
  "name": "Sam Rivera",
  "email": "sam.rivera@example.com",
  "age": 21,
  "course": "Computer Science",
  "enrollmentDate": "GENERATED_ISO_DATE",
  "__v": 0
}
```

**Duplicate email** — submit the same email again (email matching is
case-insensitive after normalization):

```text
curl.exe -i -X POST http://localhost:3000/students -H "Content-Type: application/json" --data-raw '{"name":"Another Student","email":"SAM.RIVERA@example.com","age":24,"course":"Mathematics"}'
```

**Expected status:** `400 Bad Request`

```json
{"error":"A student with this email already exists"}
```

**Age under 18** — submit a student with `"age":17`:

```text
curl.exe -i -X POST http://localhost:3000/students -H "Content-Type: application/json" --data-raw '{"name":"Young Student","email":"young.student@example.com","age":17,"course":"Science"}'
```

**Expected status:** `400 Bad Request`

```json
{
  "error": "Validation failed",
  "details": [
    {
      "field": "age",
      "message": "Age must be at least 18"
    }
  ]
}
```

### 2. `GET /students` — list students

**Request**

```text
curl.exe -i http://localhost:3000/students
```

**Expected status:** `200 OK`

After the create request above, the response contains the created student:

```json
[
  {
    "_id": "GENERATED_OBJECT_ID",
    "name": "Sam Rivera",
    "email": "sam.rivera@example.com",
    "age": 21,
    "course": "Computer Science",
    "enrollmentDate": "GENERATED_ISO_DATE",
    "__v": 0
  }
]
```

An empty database returns `[]`.

**Filter by minimum age**

```text
curl.exe -i "http://localhost:3000/students?minAge=20"
```

**Expected status:** `200 OK`; with the example student still stored, the
response is the same one-student array shown above. Only students with
`age >= 20` are included.

### 3. `GET /students/:id` — fetch one student

Replace `YOUR_STUDENT_ID` with the `_id` returned by `POST /students`.

```text
curl.exe -i http://localhost:3000/students/YOUR_STUDENT_ID
```

**Expected status:** `200 OK`; the response JSON is the created student
object shown in the `POST` example.

**Invalid ObjectId** (`not-an-object-id`):

```text
curl.exe -i http://localhost:3000/students/not-an-object-id
```

**Expected status:** `400 Bad Request`

```json
{"error":"Invalid student ID"}
```

**Valid ObjectId that does not exist** (`000000000000000000000000`):

```text
curl.exe -i http://localhost:3000/students/000000000000000000000000
```

**Expected status:** `404 Not Found`

```json
{"error":"Student not found"}
```

### 4. `PUT /students/:id` — update a student

Replace `YOUR_STUDENT_ID` with the created student's `_id`.

```text
curl.exe -i -X PUT http://localhost:3000/students/YOUR_STUDENT_ID -H "Content-Type: application/json" --data-raw '{"age":22,"course":"Data Science"}'
```

**Expected status:** `200 OK`

```json
{
  "_id": "GENERATED_OBJECT_ID",
  "name": "Sam Rivera",
  "email": "sam.rivera@example.com",
  "age": 22,
  "course": "Data Science",
  "enrollmentDate": "GENERATED_ISO_DATE",
  "__v": 0
}
```

Updates use MongoDB `$set` and run Mongoose validators. For example, updating
`age` to `17` returns **`400 Bad Request`** with the same validation error
JSON shown for the invalid create request. An invalid ID returns **400** with
`{"error":"Invalid student ID"}`; a valid but unknown ID returns **404** with
`{"error":"Student not found"}`.

### 5. `DELETE /students/:id` — delete a student

Replace `YOUR_STUDENT_ID` with the created student's `_id`.

```text
curl.exe -i -X DELETE http://localhost:3000/students/YOUR_STUDENT_ID
```

**Expected status:** `200 OK`

```json
{
  "message": "Student deleted successfully",
  "student": {
    "_id": "GENERATED_OBJECT_ID",
    "name": "Sam Rivera",
    "email": "sam.rivera@example.com",
    "age": 22,
    "course": "Data Science",
    "enrollmentDate": "GENERATED_ISO_DATE",
    "__v": 0
  }
}
```

An invalid ID returns **`400 Bad Request`** with
`{"error":"Invalid student ID"}`. A valid but unknown ID returns
**`404 Not Found`** with `{"error":"Student not found"}`.

## Project structure

```text
Ass_5_Student_Records_MongoDB_API/
├── config/
│   └── db.js
├── controllers/
│   └── studentController.js
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```
