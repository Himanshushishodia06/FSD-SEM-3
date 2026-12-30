require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const app = express();
const port = process.env.PORT || 3000;
const mongoUri =
  process.env.MONGO_URI || 'mongodb://mongo:27017/studentDB';

app.use(express.json());

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 0 },
    course: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  },
  { timestamps: true },
);

const Student = mongoose.model('Student', studentSchema);

app.get('/', (req, res) => {
  res.status(200).json({ message: 'Experiment 11 Node.js + MongoDB API is running.' });
});

app.get('/students', async (req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 }).lean();
    return res.status(200).json(students);
  } catch (error) {
    return next(error);
  }
});

app.post('/students', async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    return res.status(201).json(student);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'A student with this email already exists' });
    }
    if (error instanceof mongoose.Error.ValidationError) {
      return res.status(400).json({
        error: 'Student validation failed',
        details: Object.values(error.errors).map(({ message }) => message),
      });
    }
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
    console.log('Connected to MongoDB.');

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
