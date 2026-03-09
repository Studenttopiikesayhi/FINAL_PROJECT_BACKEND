CREATE DATABASE IF NOT EXISTS company_db;
USE company_db;

CREATE TABLE IF NOT EXISTS employees (
                                         id INT AUTO_INCREMENT PRIMARY KEY,
                                         name VARCHAR(255) NOT NULL,
    position VARCHAR(100) NOT NULL,
    salary DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

-- ใส่ข้อมูลพนักงานทดสอบไปก่อน 2 คน
INSERT INTO employees (name, position, salary) VALUES
                                                   ('สมชาย ใจดี', 'IT Support', 25000.00),
                                                   ('สมหญิง รักงาน', 'HR Manager', 45000.00);