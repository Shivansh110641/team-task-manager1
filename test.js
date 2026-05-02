require('dotenv').config();
const { Client } = require('pg');

const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
});

async function testConnection() {
    try {
        console.log("Connecting to database...");
        await client.connect();
        console.log("✅ SUCCESS: Database connected perfectly!");
        await client.end();
    } catch (err) {
        console.log("❌ ERROR AAYA HAI:");
        console.error(err.message);
    }
}

testConnection();