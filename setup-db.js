require('dotenv').config();
const { Client } = require('pg');

const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
});

const createTablesQuery = `
    -- 1. Users Table
    CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- 2. Projects Table
    CREATE TABLE IF NOT EXISTS projects (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        description TEXT,
        created_by INT REFERENCES users(id) ON DELETE SET NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- 3. Project Members (Role-Based Access ke liye)
    CREATE TABLE IF NOT EXISTS project_members (
        project_id INT REFERENCES projects(id) ON DELETE CASCADE,
        user_id INT REFERENCES users(id) ON DELETE CASCADE,
        role VARCHAR(20) CHECK (role IN ('Admin', 'Member')) DEFAULT 'Member',
        PRIMARY KEY (project_id, user_id)
    );

    -- 4. Tasks Table
    CREATE TABLE IF NOT EXISTS tasks (
        id SERIAL PRIMARY KEY,
        project_id INT REFERENCES projects(id) ON DELETE CASCADE,
        title VARCHAR(150) NOT NULL,
        description TEXT,
        status VARCHAR(20) CHECK (status IN ('To Do', 'In Progress', 'Done')) DEFAULT 'To Do',
        due_date DATE,
        assigned_to INT REFERENCES users(id) ON DELETE SET NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
`;

async function setupDatabase() {
    try {
        console.log("Connecting to database to create tables...");
        await client.connect();
        await client.query(createTablesQuery);
        console.log("✅ SUCCESS: Saari tables perfectly ban gayi hain!");
    } catch (err) {
        console.error("❌ ERROR AAYA HAI:", err.message);
    } finally {
        await client.end();
    }
}

setupDatabase();