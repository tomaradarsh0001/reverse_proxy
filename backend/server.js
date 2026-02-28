const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MySQL Connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('✅ Connected to MySQL database');
});

// Test route - Display page
app.get('/api/info', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Backend Test Page</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                }
                .container {
                    text-align: center;
                    padding: 40px;
                    background: rgba(255,255,255,0.1);
                    border-radius: 10px;
                    backdrop-filter: blur(10px);
                }
                h1 {
                    font-size: 3em;
                    margin-bottom: 20px;
                }
                p {
                    font-size: 1.2em;
                    margin-bottom: 30px;
                }
                .endpoints {
                    text-align: left;
                    background: rgba(0,0,0,0.2);
                    padding: 20px;
                    border-radius: 5px;
                }
                li {
                    margin: 10px 0;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>🚀 Hi! This is the Backend Page</h1>
                <p>Express.js server is running successfully!</p>
                <div class="endpoints">
                    <h3>Available Endpoints:</h3>
                    <ul>
                        <li>GET / - This test page</li>
                        <li>GET /api/persons - Get all persons</li>
                        <li>POST /api/persons - Add a new person</li>
                        <li>DELETE /api/persons/:id - Delete a person</li>
                    </ul>
                </div>
            </div>
        </body>
        </html>
    `);
});

// GET API - Fetch all persons
app.get('/api/persons', (req, res) => {
    const sql = 'SELECT * FROM persons ORDER BY created_at DESC';
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching persons:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.json(results);
    });
});

// POST API - Add new person
app.post('/api/persons', (req, res) => {
    const { name, phone, city } = req.body;

    // Validation
    if (!name || !phone || !city) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const sql = 'INSERT INTO persons (name, phone, city) VALUES (?, ?, ?)';
    db.query(sql, [name, phone, city], (err, result) => {
        if (err) {
            console.error('Error adding person:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        // Fetch and return the newly created person
        const selectSql = 'SELECT * FROM persons WHERE id = ?';
        db.query(selectSql, [result.insertId], (err, newPerson) => {
            if (err) {
                return res.status(201).json({
                    message: 'Person added successfully',
                    id: result.insertId
                });
            }
            res.status(201).json(newPerson[0]);
        });
    });
});

// DELETE API - Delete a person
app.delete('/api/persons/:id', (req, res) => {
    const { id } = req.params;

    const sql = 'DELETE FROM persons WHERE id = ?';
    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error('Error deleting person:', err);
            return res.status(500).json({ error: 'Database error' });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Person not found' });
        }

        res.json({ message: 'Person deleted successfully' });
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
    console.log(`📱 Test page: http://localhost:${PORT}`);
    console.log(`🔗 API endpoint: http://localhost:${PORT}/api/persons`);
});