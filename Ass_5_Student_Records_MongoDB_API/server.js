require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use('/students', studentRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.use((error, req, res, next) => {
    if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
        return res.status(400).json({ error: 'Invalid JSON request body' });
    }

    if (error && error.code === 11000) {
        return res.status(400).json({
            error: 'A student with this email already exists'
        });
    }

    if (error instanceof require('mongoose').Error.ValidationError) {
        const details = Object.values(error.errors).map((validationError) => ({
            field: validationError.path,
            message: validationError.message
        }));
        return res.status(400).json({ error: 'Validation failed', details });
    }

    console.error(error);
    return res.status(500).json({ error: 'Internal server error' });
});

async function startServer() {
    await connectDB();
    app.listen(port, () => {
        console.log(`Student Records API is running at http://localhost:${port}`);
    });
}

if (require.main === module) {
    startServer().catch((error) => {
        console.error(`Unable to start the Student Records API: ${error.message}`);
        process.exitCode = 1;
    });
}

module.exports = app;
