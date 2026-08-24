-- ==========================================================
-- HealthRisk AI - Manual database setup (optional)
-- ==========================================================
-- You do NOT have to run this manually - Spring Boot will create the
-- database (createDatabaseIfNotExist=true) and tables (ddl-auto=update)
-- automatically the first time you start the application.
--
-- This script is provided only as a reference / for beginners who want
-- to see (or create) the schema by hand.
-- ==========================================================

CREATE DATABASE IF NOT EXISTS healthrisk;

USE healthrisk;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS health_assessments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    age INT NOT NULL,
    gender VARCHAR(50) NOT NULL,
    height DOUBLE NOT NULL,
    weight DOUBLE NOT NULL,
    bmi DOUBLE NOT NULL,
    systolic_bp INT,
    diastolic_bp INT,
    glucose DOUBLE,
    cholesterol DOUBLE,
    heart_rate INT,
    risk_level VARCHAR(20) NOT NULL,
    created_at DATETIME NOT NULL
);
