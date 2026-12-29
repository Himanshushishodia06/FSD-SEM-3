const express = require('express');
const studentController = require('../controllers/studentController');

const router = express.Router();

router.param('id', studentController.validateStudentId);

router.route('/')
    .post(studentController.createStudent)
    .get(studentController.getStudents);

router.route('/:id')
    .get(studentController.getStudentById)
    .put(studentController.updateStudent)
    .delete(studentController.deleteStudent);

module.exports = router;
