import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Button, Card } from 'react-bootstrap';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    console.log('Dashboard useEffect triggered');
    const token = localStorage.getItem('token');
    if (!token) {
      console.log('No token found, redirecting to login');
      navigate('/login');
      return;
    }
    const userData = JSON.parse(localStorage.getItem('user'));
    console.log('User data loaded:', userData);
    setUser(userData);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) return <div>Loading...</div>;

  return (
    <Container className="mt-5">
      <h2>Dashboard</h2>
      <p>Welcome, {user.name} ({user.role})</p>
      <Card className="mb-3">
        <Card.Body>
          {user.role === 'lecturer' && (
            <>
              <Button variant="primary" onClick={() => navigate('/lecturer-form')}>Submit Report</Button>
              <Button variant="secondary" className="ms-2">View Reports</Button>
            </>
          )}
          {user.role === 'student' && (
            <>
              <Button variant="primary">Rate Lecture</Button>
              <Button variant="secondary" className="ms-2">View Ratings</Button>
            </>
          )}
          {user.role === 'prl' && (
            <>
              <Button variant="primary">View Courses</Button>
              <Button variant="secondary" className="ms-2">View Reports</Button>
            </>
          )}
          {user.role === 'pl' && (
            <>
              <Button variant="primary">Manage Courses</Button>
              <Button variant="secondary" className="ms-2">View Reports</Button>
            </>
          )}
        </Card.Body>
      </Card>
      <Button variant="danger" onClick={handleLogout}>Logout</Button>
    </Container>
  );
};

export default Dashboard;
