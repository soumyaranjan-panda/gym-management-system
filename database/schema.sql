-- Database: gym_db
-- Run this in MySQL to create the database and table

CREATE DATABASE IF NOT EXISTS gym_db;
USE gym_db;

-- Create members table
CREATE TABLE IF NOT EXISTS members (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20) NOT NULL,
    email VARCHAR(255),
    age INT,
    gender VARCHAR(20),
    address TEXT,
    membership_plan VARCHAR(50) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    amount_paid DECIMAL(10, 2),
    payment_status VARCHAR(20),
    payment_method VARCHAR(20)
);

-- Sample insert
INSERT INTO members (full_name, phone_number, email, age, gender, address, membership_plan, start_date, end_date, amount_paid, payment_status, payment_method)
VALUES ('John Doe', '9876543210', 'john@example.com', 25, 'Male', '123 Main St, City', '1 Year', '2026-01-01', '2027-01-01', 12000.00, 'PAID', 'UPI');