-- Database Creation
CREATE DATABASE IF NOT EXISTS employee_db;
USE employee_db;

-- Employee Table
CREATE TABLE IF NOT EXISTS emp (
    eno INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    designation VARCHAR(50),
    salary DECIMAL(10, 2),
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Login Table for Web App
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(50) NOT NULL
);

-- Insert Sample User
INSERT IGNORE INTO users (username, password) VALUES ('admin', 'admin123');

-- Insert Sample Data
INSERT INTO emp (name, age, designation, salary) VALUES ('John Doe', 28, 'Software Engineer', 60000);
INSERT INTO emp (name, age, designation, salary) VALUES ('Jane Smith', 32, 'Project Manager', 85000);
INSERT INTO emp (name, age, designation, salary) VALUES ('Mike Johnson', 24, 'Intern', 25000);
