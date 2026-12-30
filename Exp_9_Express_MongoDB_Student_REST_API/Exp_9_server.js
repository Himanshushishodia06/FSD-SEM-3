require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const app = express();
const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentDB';

app.use(express.json());

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true },
    course: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  },
  { collection: 'students' },
);

const Student = mongoose.model('Student', studentSchema);

function isValidStudentId(id) {
  return mongoose.isObjectIdOrHexString(id);
}

function sendWriteError(error, res, next) {
  if (error.code === 11000) {
    return res.status(400).json({ error: 'A student with this email already exists' });
  }
  if (error instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({
      error: 'Student validation failed',
      details: Object.values(error.errors).map((validationError) => validationError.message),
    });
  }
  return next(error);
}

app.post('/students', async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    return res.status(201).json(student);
  } catch (error) {
    return sendWriteError(error, res, next);
  }
});

app.get('/students', async (req, res, next) => {
  try {
    const students = await Student.find().sort({ _id: 1 }).lean();
    return res.status(200).json(students);
  } catch (error) {
    return next(error);
  }
});

app.put('/students/:id', async (req, res, next) => {
  if (!isValidStudentId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid student ID' });
  }
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({ error: 'A JSON object with student fields is required' });
  }

  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: 'after',
      runValidators: true,
    });
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    return res.status(200).json(student);
  } catch (error) {
    return sendWriteError(error, res, next);
  }
});

app.delete('/students/:id', async (req, res, next) => {
  if (!isValidStudentId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid student ID' });
  }

  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    return res.status(200).json({
      message: 'Student deleted successfully',
      student,
    });
  } catch (error) {
    return next(error);
  }
});

app.use((error, req, res, next) => {
  console.error('Request failed:', error);
  if (res.headersSent) {
    return next(error);
  }
  return res.status(500).json({ error: 'Internal Server Error' });
});

async function startServer() {
  try {
    await mongoose.connect(mongoUri);
    const server = app.listen(port, () => {
      console.log(`Server listening at http://localhost:${port}`);
    });

    async function stopServer() {
      server.close(async (error) => {
        if (error) {
          console.error('Failed to stop server:', error);
          process.exitCode = 1;
          return;
        }

        try {
          await mongoose.disconnect();
          console.log('Server stopped and MongoDB disconnected.');
        } catch (disconnectError) {
          console.error('Failed to disconnect from MongoDB:', disconnectError);
          process.exitCode = 1;
        }
      });
    }

    process.once('SIGINT', stopServer);
    process.once('SIGTERM', stopServer);
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error.message);
    process.exitCode = 1;
  }
}

startServer();
