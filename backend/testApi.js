const axios = require('axios');

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' }
});

async function test() {
  try {
    // Register
    const registerRes = await api.post('/auth/register', {
      name: 'Test Lecturer',
      email: 'lecturer@test.com',
      password: 'password123',
      role: 'lecturer'
    });
    console.log('Register response:', registerRes.data);
  } catch (error) {
    if (error.response && error.response.data && error.response.data.error && error.response.data.error.includes('Duplicate entry')) {
      console.log('User already exists, skipping registration.');
    } else {
      console.error('Register error:', error.response ? error.response.data : error.message);
    }
  }

  try {
    // Login
    const loginRes = await api.post('/auth/login', {
      email: 'lecturer@test.com',
      password: 'password123'
    });
    console.log('Login response:', loginRes.data);

    const token = loginRes.data.token;

    // Submit report
    const reportRes = await api.post('/reports', {
      facultyName: 'Science',
      className: 'CS101',
      weekOfReporting: 'Week 1',
      dateOfLecture: '2025-05-01',
      courseName: 'Computer Science',
      courseCode: 'CS101',
      lecturerName: 'Test Lecturer',
      actualStudentsPresent: 30,
      totalRegisteredStudents: 35,
      venue: 'Room 101',
      scheduledTime: '09:00:00',
      topicTaught: 'Intro to CS',
      learningOutcomes: 'Understand basics',
      recommendations: 'More examples'
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('Report submission response:', reportRes.data);

  } catch (error) {
    if (error.response) {
      console.error('Error response:', error.response.data);
    } else {
      console.error('Error:', error.message);
    }
  }
}

test();
