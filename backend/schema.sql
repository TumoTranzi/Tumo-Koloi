-- LUCT Reporting Database Schema

CREATE DATABASE IF NOT EXISTS luct_reporting;
USE luct_reporting;

-- Users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('student', 'lecturer', 'prl', 'pl') NOT NULL,
    faculty VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Courses table
CREATE TABLE courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    code VARCHAR(50) UNIQUE NOT NULL,
    faculty VARCHAR(255),
    program_leader_id INT,
    FOREIGN KEY (program_leader_id) REFERENCES users(id)
);

-- Lectures table (for scheduling)
CREATE TABLE lectures (
    id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    lecturer_id INT NOT NULL,
    date DATE NOT NULL,
    venue VARCHAR(255),
    scheduled_time TIME,
    topic VARCHAR(255),
    learning_outcomes TEXT,
    FOREIGN KEY (course_id) REFERENCES courses(id),
    FOREIGN KEY (lecturer_id) REFERENCES users(id)
);

-- Reports table (lecturer reporting)
CREATE TABLE reports (
    id INT AUTO_INCREMENT PRIMARY KEY,
    lecturer_id INT NOT NULL,
    faculty_name VARCHAR(255),
    class_name VARCHAR(255),
    week_of_reporting VARCHAR(50),
    date_of_lecture DATE,
    course_name VARCHAR(255),
    course_code VARCHAR(50),
    lecturer_name VARCHAR(255),
    actual_students_present INT,
    total_registered_students INT,
    venue VARCHAR(255),
    scheduled_time TIME,
    topic_taught VARCHAR(255),
    learning_outcomes TEXT,
    recommendations TEXT,
    prl_feedback TEXT,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (lecturer_id) REFERENCES users(id)
);

-- Ratings table (student ratings)
CREATE TABLE ratings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    lecture_id INT NOT NULL,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    rated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id),
    FOREIGN KEY (lecture_id) REFERENCES lectures(id)
);

-- Indexes for search
CREATE INDEX idx_reports_lecturer ON reports(lecturer_id);
CREATE INDEX idx_ratings_lecture ON ratings(lecture_id);
CREATE INDEX idx_lectures_course ON lectures(course_id);
CREATE INDEX idx_lectures_lecturer ON lectures(lecturer_id);
