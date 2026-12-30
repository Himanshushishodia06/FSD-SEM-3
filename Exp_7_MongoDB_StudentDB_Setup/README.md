# Experiment 7: MongoDB `studentDB` Setup

This project connects to MongoDB, selects the `studentDB` database, creates the `students` collection if needed, and lists collections to verify it exists. It uses the official MongoDB Node.js driver and `dotenv`.

## Set up MongoDB

### Local MongoDB

1. Install MongoDB Community Server for your operating system from [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community). On Windows, the installer can configure MongoDB to run as a service.
2. Start the `mongod` service and confirm it is listening at `127.0.0.1:27017`.
3. The script uses `mongodb://127.0.0.1:27017` by default.

### MongoDB Atlas

1. Create a free cluster at [mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register).
2. Create a database user and allow your client IP address in Network Access.
3. Copy the Node.js driver connection URI, replace its username/password placeholders, and put it in a `.env` file as `MONGO_URI=...`. Start from `.env.example`; `.env` is excluded from Git.

## Install and run

From the repository root:

```bash
cd Exp_7_MongoDB_StudentDB_Setup
npm install
node Exp_7_setup_studentDB.js
```

## Equivalent `mongosh` commands

```javascript
use studentDB
db.createCollection("students")
show dbs
show collections
```

Expected results on a new local database:

- `use studentDB` switches to `studentDB`.
- `db.createCollection("students")` returns `{ ok: 1 }`.
- `show dbs` includes `studentDB` (database sizes and other listed databases depend on the MongoDB server).
- `show collections` lists `students`.

If the collection already exists, `db.createCollection("students")` reports `NamespaceExists`; `show collections` should still list `students`. The Node.js script handles this case and continues verification.

## Actual terminal output

MongoDB was available locally. This is the output captured from `node Exp_7_setup_studentDB.js`:

```text
Connected to MongoDB.
Selected database "studentDB".
Collection "students" already exists.
Collections in "studentDB":
[
  "students"
]
Verified database "studentDB" and collection "students".
MongoDB connection closed.
```

The same captured output is saved in `Exp_7_output.txt`.
