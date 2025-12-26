require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const mysql = require('mysql2/promise');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
};

let pool;

async function initDb() {
    // Retry loop supaya menunggu MySQL siap
    const maxRetries = 10;
    let retries = 0;

    while (retries < maxRetries) {
        try {
            pool = await mysql.createPool(dbConfig);

            const createTableSQL = `
                CREATE TABLE IF NOT EXISTS users (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    name VARCHAR(255) NOT NULL,
                    email VARCHAR(255) NOT NULL UNIQUE,
                    role VARCHAR(50) NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
            `;
            await pool.query(createTableSQL);
            console.log('✅ Connected to MySQL & users table ready');
            return;
        } catch (err) {
            retries++;
            console.log(`⏳ Waiting for MySQL to be ready... retry ${retries}`);
            await new Promise(res => setTimeout(res, 3000));
        }
    }

    console.error('❌ Could not connect to MySQL');
    process.exit(1);
}

async function startServer() {
    await initDb();
    module.exports.pool = pool;

    // Routes
    const userRoutes = require('./routes/userRoutes');
    app.use('/users', userRoutes);

    // Example route to notify
    app.post('/notify/:userId', async (req, res) => {
        try {
            const userId = req.params.userId;
            const url = `${process.env.NOTIFICATION_SERVICE_URL}/notify`;
            const response = await axios.post(url, { userId });
            res.json({ message: 'Notification sent', data: response.data });
        } catch (err) {
            res.status(500).json({ message: 'Failed to send notification', error: err.message });
        }
    });

    app.get('/', (req, res) => {
        res.sendFile(path.join(__dirname, 'user.html'));
    });

    app.listen(PORT, () => {
        console.log(`🚀 User Service running on http://localhost:${PORT}`);
    });
}

startServer();
