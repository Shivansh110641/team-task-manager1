const express = require('express');
const db = require('./db');
const app = express();

app.use(express.json());
app.use('/api/auth', require('./routes/auth'));

app.get('/', (req, res) => {
    res.send('Task Manager API is running!');
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});