const mongoose = require('mongoose');
const Student = require('../models/Student');

const updateableFields = ['name', 'email', 'age', 'course', 'enrollmentDate'];

function validateStudentId(req, res, next, id) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'Invalid student ID' });
    }

    return next();
}

async function createStudent(req, res, next) {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
        return res.status(400).json({ error: 'Request body must be a JSON object' });
    }

    try {
        const student = await Student.create(req.body);
        return res.status(201).json(student);
    } catch (error) {
        return next(error);
    }
}

async function getStudents(req, res, next) {
    const filter = {};
    if (req.query.minAge !== undefined) {
        if (typeof req.query.minAge !== 'string' || req.query.minAge.trim() === '') {
            return res.status(400).json({
                error: 'minAge must be a valid non-negative number'
            });
        }

        const minAge = Number(req.query.minAge);
        if (!Number.isFinite(minAge) || minAge < 0) {
            return res.status(400).json({
                error: 'minAge must be a valid non-negative number'
            });
        }

        filter.age = { $gte: minAge };
    }

    try {
        const students = await Student.find(filter);
        return res.status(200).json(students);
    } catch (error) {
        return next(error);
    }
}

async function getStudentById(req, res, next) {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }

        return res.status(200).json(student);
    } catch (error) {
        return next(error);
    }
}

async function updateStudent(req, res, next) {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
        return res.status(400).json({ error: 'Request body must be a JSON object' });
    }

    const updates = {};
    for (const field of updateableFields) {
        if (Object.prototype.hasOwnProperty.call(req.body, field)) {
            updates[field] = req.body[field];
        }
    }

    if (Object.keys(updates).length === 0) {
        return res.status(400).json({
            error: 'At least one valid student field must be provided'
        });
    }

    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { $set: updates },
            { new: true, runValidators: true }
        );
        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }

        return res.status(200).json(student);
    } catch (error) {
        return next(error);
    }
}

async function deleteStudent(req, res, next) {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).json({ error: 'Student not found' });
        }

        return res.status(200).json({
            message: 'Student deleted successfully',
            student
        });
    } catch (error) {
        return next(error);
    }
}

module.exports = {
    createStudent,
    deleteStudent,
    getStudentById,
    getStudents,
    updateStudent,
    validateStudentId
};
