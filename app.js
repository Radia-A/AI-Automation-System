const express = require('express');
const app = express();

app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Server is running successfully!');
});

// Test API route
app.get('/api/test', (req, res) => {
    res.json({ message: 'API is working!' });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});