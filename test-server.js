const express = require('express');
const dotenv = require('dotenv');

// Load env vars
dotenv.config();

console.log('Starting server...');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Server is working!');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`✅ Test server running on port ${PORT}`);
    console.log(`🌐 Open: http://localhost:${PORT}`);
});
