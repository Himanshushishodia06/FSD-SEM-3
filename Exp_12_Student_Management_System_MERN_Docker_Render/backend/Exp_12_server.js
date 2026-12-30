require('dotenv').config();

const path = require('node:path');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Student = require('./models/Student');

const app = express();
const port = process.env.PORT || 3000;
const mongoUri =
  process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentDB';
const frontendDist = path.resolve(__dirname, '../frontend/dist');

app.use(cors());
app.use(express.json());

function isValidStudentId(id) {
  return mongoose.isObjectIdOrHexString(id);
}

function handleWriteError(error, res, next) {
  if (error.code === 11000) {
    const duplicatedField = Object.keys(error.keyPattern || {})[0];
    return res.status(400).json({
      error: duplicatedField
        ? `${duplicatedField} already exists`
        : 'A student with these details already exists',
    });
  }
  if (error instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({
      error: 'Student validation failed',
      details: Object.values(error.errors).map(({ message }) => message),
    });
  }
  return next(error);
}

app.get('/api/students', async (req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 }).lean();
    return res.status(200).json(students);
  } catch (error) {
    return next(error);
  }
});

app.post('/api/students', async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    return res.status(201).json(student);
  } catch (error) {
    return handleWriteError(error, res, next);
  }
});

app.put('/api/students/:id', async (req, res, next) => {
  if (!isValidStudentId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid student ID' });
  }

  const allowedFields = ['name', 'email', 'age', 'course', 'rollNumber'];
  const updates = Object.fromEntries(
    Object.entries(req.body || {}).filter(([field]) => allowedFields.includes(field)),
  );
  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ error: 'Provide at least one valid student field' });
  }

  try {
    const student = await Student.findByIdAndUpdate(req.params.id, updates, {
      returnDocument: 'after',
      runValidators: true,
    });
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    return res.status(200).json(student);
  } catch (error) {
    return handleWriteError(error, res, next);
  }
});

app.delete('/api/students/:id', async (req, res, next) => {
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

app.use('/api', (req, res) => {
  res.status(404).json({ error: 'API route not found' });
});

app.use(express.static(frontendDist));

app.get(/.*/, (req, res, next) => {
  res.sendFile(path.join(frontendDist, 'index.html'), (error) => {
    if (error) {
      next(error);
    }
  });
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
    console.log('Connected to MongoDB.');

    const server = app.listen(port, () => {
      console.log(`Student Management System listening on port ${port}.`);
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
