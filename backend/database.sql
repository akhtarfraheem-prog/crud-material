-- Create database
CREATE DATABASE IF NOT EXISTS crud_db;

-- Use database
USE crud_db;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  phone VARCHAR(20),
  position VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO users (name, email, phone, position) VALUES
('John Doe', 'john.doe@example.com', '123-456-7890', 'Software Engineer'),
('Jane Smith', 'jane.smith@example.com', '234-567-8901', 'Project Manager'),
('Bob Johnson', 'bob.johnson@example.com', '345-678-9012', 'UI/UX Designer'),
('Alice Williams', 'alice.williams@example.com', '456-789-0123', 'Data Analyst'),
('Charlie Brown', 'charlie.brown@example.com', '567-890-1234', 'DevOps Engineer');
