const express = require('express');
const db = require('../db');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Submit report
router.post('/', authenticateToken, (req, res) => {
  const { facultyName, className, weekOfReporting, dateOfLecture, courseName, courseCode, lecturerName, actualStudentsPresent, totalRegisteredStudents, venue, scheduledTime, topicTaught, learningOutcomes, recommendations } = req.body;
  const lecturerId = req.user.id;

  const query = `INSERT INTO reports (lecturer_id, faculty_name, class_name, week_of_reporting, date_of_lecture, course_name, course_code, lecturer_name, actual_students_present, total_registered_students, venue, scheduled_time, topic_taught, learning_outcomes, recommendations) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  db.query(query, [lecturerId, facultyName, className, weekOfReporting, dateOfLecture, courseName, courseCode, lecturerName, actualStudentsPresent, totalRegisteredStudents, venue, scheduledTime, topicTaught, learningOutcomes, recommendations], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'Report submitted' });
  });
});

// Get reports for lecturer
router.get('/', authenticateToken, (req, res) => {
  const lecturerId = req.user.id;
  const query = 'SELECT * FROM reports WHERE lecturer_id = ?';
  db.query(query, [lecturerId], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

module.exports = router;
