import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Form, Button, Alert } from 'react-bootstrap';

const LecturerForm = () => {
  const [formData, setFormData] = useState({
    facultyName: '',
    className: '',
    weekOfReporting: '',
    dateOfLecture: '',
    courseName: '',
    courseCode: '',
    lecturerName: '',
    actualStudentsPresent: '',
    totalRegisteredStudents: '',
    venue: '',
    scheduledTime: '',
    topicTaught: '',
    learningOutcomes: '',
    recommendations: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post('http://localhost:5000/api/reports', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('Report submission response:', response.data);
      setSuccess('Report submitted successfully');
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      console.error('Report submission error:', err);
      setError('Submission failed');
    }
  };

  return (
    <Container className="mt-5">
      <h2>Lecturer Reporting Form</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Faculty Name</Form.Label>
          <Form.Control type="text" name="facultyName" value={formData.facultyName} onChange={handleChange} required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Class Name</Form.Label>
          <Form.Control type="text" name="className" value={formData.className} onChange={handleChange} required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Week of Reporting</Form.Label>
          <Form.Control type="text" name="weekOfReporting" value={formData.weekOfReporting} onChange={handleChange} required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Date of Lecture</Form.Label>
          <Form.Control type="date" name="dateOfLecture" value={formData.dateOfLecture} onChange={handleChange} required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Course Name</Form.Label>
          <Form.Control type="text" name="courseName" value={formData.courseName} onChange={handleChange} required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Course Code</Form.Label>
          <Form.Control type="text" name="courseCode" value={formData.courseCode} onChange={handleChange} required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Lecturer's Name</Form.Label>
          <Form.Control type="text" name="lecturerName" value={formData.lecturerName} onChange={handleChange} required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Actual Number of Students Present</Form.Label>
          <Form.Control type="number" name="actualStudentsPresent" value={formData.actualStudentsPresent} onChange={handleChange} required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Total Number of Registered Students</Form.Label>
          <Form.Control type="number" name="totalRegisteredStudents" value={formData.totalRegisteredStudents} onChange={handleChange} required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Venue of the Class</Form.Label>
          <Form.Control type="text" name="venue" value={formData.venue} onChange={handleChange} required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Scheduled Lecture Time</Form.Label>
          <Form.Control type="time" name="scheduledTime" value={formData.scheduledTime} onChange={handleChange} required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Topic Taught</Form.Label>
          <Form.Control type="text" name="topicTaught" value={formData.topicTaught} onChange={handleChange} required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Learning Outcomes of the Topic</Form.Label>
          <Form.Control as="textarea" name="learningOutcomes" value={formData.learningOutcomes} onChange={handleChange} required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Lecturer's Recommendations</Form.Label>
          <Form.Control as="textarea" name="recommendations" value={formData.recommendations} onChange={handleChange} required />
        </Form.Group>
        <Button type="submit" variant="primary">Submit Report</Button>
      </Form>
    </Container>
  );
};

export default LecturerForm;
