const express = require('express');
const router = express.Router();
const User = require('../models/User'); // Path to your User model
const jwt = require('jsonwebtoken'); // You need to install this: npm install jsonwebtoken

// This is your secret key. You should ideally store this in an environment variable.
const jwtSecret = 'ankaeshika'; 

router.post('/add-pill', async (req, res) => {
  try {
    const token = req.headers.authorization;
    if (!token) {
      return res.status(401).json({ message: 'Authorization token not found.' });
    }

    const tokenValue = token.split(' ')[1];

    let userId;
    try {
      const decodedToken = jwt.verify(tokenValue, jwtSecret);
      userId = decodedToken.id; 
    } catch (error) {
      return res.status(401).json({ message: 'Invalid or expired token.' });
    }

    const pillData = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $push: { pills: pillData } },
      { new: true, useFindAndModify: false }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found.' });
    }

    res.status(200).json({ message: 'Pill added successfully.', user: updatedUser });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

module.exports = router;