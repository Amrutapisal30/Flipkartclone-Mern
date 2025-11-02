const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('./User.js'); // your user schema
const cors=require('cors')
const app = express();
app.use(express.json());
app.use(cors())


//  Define JWT secret key
const JWT_SECRET = 'mySuperSecretKey123'; // In production, use environment variable

// Connect MongoDB
mongoose.connect('mongodb://localhost:27017/810', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// // ðŸ“ Register Route
// app.post('/register', async (req, res) => {
//   try {
//     const { username, email, password } = req.body;

//     const existingUser = await User.findOne({ email });
//     if (existingUser) return res.status(400).json({ message: "User already exists" });

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const newUser = new User({ username, email, password: hashedPassword });
//     const savedUser = await newUser.save();

//     const token = jwt.sign({ id: savedUser._id }, JWT_SECRET, { expiresIn: '1h' });

//     res.status(201).json({ user: savedUser, token });

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });
app.post('/register', async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      role: role || 'user' // defaults to user
    });

    const savedUser = await newUser.save();

    const token = jwt.sign({ id: savedUser._id }, JWT_SECRET, { expiresIn: '1h' });

    res.status(201).json({ user: savedUser, token });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// // ðŸ” Login Route
// app.post('/login', async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ message: "Invalid email or password" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });

//     const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1h' });

//     res.json({ message: "Login successful", token });

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1h' });

    res.json({
      message: "Login successful",
      token,
      role: user.role // send role
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ðŸš€ Start server
app.listen(5001, () => {
  console.log("Server running on port 5001");
});
