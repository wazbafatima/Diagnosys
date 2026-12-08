-- 1. Database Banana
CREATE DATABASE IF NOT EXISTS diagnosys_db;
USE diagnosys_db;

-- 2. Users Table (for Admins, Technicians)
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'technician') DEFAULT 'technician',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Devices Table (Each computer details)
CREATE TABLE devices (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_name VARCHAR(100) NOT NULL,
    agent_token VARCHAR(255) UNIQUE NOT NULL, -- Security ke liye
    os VARCHAR(50),
    group_name VARCHAR(50) DEFAULT 'General',
    last_seen TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('online', 'offline') DEFAULT 'offline'
);

-- 4. Metrics Table (CPU, RAM data of every 30 sec)
CREATE TABLE metrics (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    device_id INT NOT NULL,
    cpu_usage DECIMAL(5,2),
    ram_usage DECIMAL(5,2),
    disk_usage DECIMAL(5,2),
    temperature DECIMAL(5,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (device_id) REFERENCES devices(id) ON DELETE CASCADE
);

-- 5. Diagnoses Table (System Auto dedect problems aur solutions)
CREATE TABLE diagnoses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_id INT NOT NULL,
    issue VARCHAR(255) NOT NULL,          -- e.g., "High Disk Usage"
    cause TEXT NOT NULL,                  -- e.g., "chrome.exe using 4GB"
    recommendation TEXT NOT NULL,         -- e.g., "Close unused tabs"
    confidence INT,                       -- e.g., 85 (85%)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (device_id) REFERENCES devices(id) ON DELETE CASCADE
);

-- 6. Tickets Table (Auto-create tickets)
CREATE TABLE tickets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_id INT NOT NULL,
    diagnosis_id INT,
    status ENUM('OPEN', 'IN_PROGRESS', 'RESOLVED') DEFAULT 'OPEN',
    assigned_to INT,                      -- Kis technician ko diya
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP NULL,
    FOREIGN KEY (device_id) REFERENCES devices(id) ON DELETE CASCADE,
    FOREIGN KEY (diagnosis_id) REFERENCES diagnoses(id) ON DELETE SET NULL,
    FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE alerts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    device_id INT NOT NULL,
    diagnosis_id INT,
    message TEXT NOT NULL,
    severity ENUM('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')
        DEFAULT 'MEDIUM',
    status ENUM('ACTIVE', 'ACKNOWLEDGED', 'RESOLVED')
        DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (device_id)
        REFERENCES devices(id) ON DELETE CASCADE,

    FOREIGN KEY (diagnosis_id)
        REFERENCES diagnoses(id) ON DELETE SET NULL
);
