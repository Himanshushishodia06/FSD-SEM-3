# Experiment 8: MongoDB Student CRUD

This project uses the official MongoDB Node.js driver and `dotenv` to perform CRUD operations on `studentDB.students`. It connects to `MONGO_URI` from `.env`, or defaults to `mongodb://127.0.0.1:27017`.

> **Data warning:** At startup the script deletes all existing documents in `studentDB.students` before inserting the sample records. Run it only against a disposable experiment database.

## Install and run

From the repository root:

```bash
cd Exp_8_MongoDB_StudentDB_CRUD
npm install
node Exp_8_mongodb_crud.js
```

To configure a different MongoDB connection, copy `.env.example` to `.env` and set `MONGO_URI`. The `.env` file is ignored by Git.

## Equivalent `mongosh` commands

These commands perform the same reset, insert, age filter, update, delete, and final display:

```javascript
use studentDB

db.students.deleteMany({})

db.students.insertMany([
  {
    _id: "student-001",
    name: "Aarav Sharma",
    age: 19,
    course: "Computer Science",
    email: "aarav@example.com"
  },
  {
    _id: "student-002",
    name: "Diya Patel",
    age: 22,
    course: "Data Science",
    email: "diya@example.com"
  },
  {
    _id: "student-003",
    name: "Kabir Singh",
    age: 20,
    course: "Mathematics",
    email: "kabir@example.com"
  },
  {
    _id: "student-004",
    name: "Meera Rao",
    age: 24,
    course: "Cybersecurity",
    email: "meera@example.com"
  },
  {
    _id: "student-005",
    name: "Rohan Gupta",
    age: 18,
    course: "Graphic Design",
    email: "rohan@example.com"
  }
])

db.students.find({ age: { $gt: 20 } }).sort({ _id: 1 })

db.students.updateOne(
  { _id: "student-001" },
  { $set: { age: 21 } }
)

db.students.deleteOne({ _id: "student-005" })

db.students.find({}).sort({ _id: 1 })
```

## Actual terminal output

MongoDB was available locally, and this output was captured from running `node Exp_8_mongodb_crud.js`:

```text
Connected to studentDB.students.
Cleared existing student records.

1. INSERT:
Inserted 5 student records.
[
  {
    "_id": "student-001",
    "name": "Aarav Sharma",
    "age": 19,
    "course": "Computer Science",
    "email": "aarav@example.com"
  },
  {
    "_id": "student-002",
    "name": "Diya Patel",
    "age": 22,
    "course": "Data Science",
    "email": "diya@example.com"
  },
  {
    "_id": "student-003",
    "name": "Kabir Singh",
    "age": 20,
    "course": "Mathematics",
    "email": "kabir@example.com"
  },
  {
    "_id": "student-004",
    "name": "Meera Rao",
    "age": 24,
    "course": "Cybersecurity",
    "email": "meera@example.com"
  },
  {
    "_id": "student-005",
    "name": "Rohan Gupta",
    "age": 18,
    "course": "Graphic Design",
    "email": "rohan@example.com"
  }
]

2. FIND students older than 20:
[
  {
    "_id": "student-002",
    "name": "Diya Patel",
    "age": 22,
    "course": "Data Science",
    "email": "diya@example.com"
  },
  {
    "_id": "student-004",
    "name": "Meera Rao",
    "age": 24,
    "course": "Cybersecurity",
    "email": "meera@example.com"
  }
]

3. UPDATE student-001 age using $set:
{
  "matchedCount": 1,
  "modifiedCount": 1,
  "student": {
    "_id": "student-001",
    "name": "Aarav Sharma",
    "age": 21,
    "course": "Computer Science",
    "email": "aarav@example.com"
  }
}

4. DELETE student-005:
Deleted 1 student record.

Final documents in studentDB.students:
[
  {
    "_id": "student-001",
    "name": "Aarav Sharma",
    "age": 21,
    "course": "Computer Science",
    "email": "aarav@example.com"
  },
  {
    "_id": "student-002",
    "name": "Diya Patel",
    "age": 22,
    "course": "Data Science",
    "email": "diya@example.com"
  },
  {
    "_id": "student-003",
    "name": "Kabir Singh",
    "age": 20,
    "course": "Mathematics",
    "email": "kabir@example.com"
  },
  {
    "_id": "student-004",
    "name": "Meera Rao",
    "age": 24,
    "course": "Cybersecurity",
    "email": "meera@example.com"
  }
]
MongoDB connection closed.
```

The same captured output is saved in `Exp_8_output.txt`.
