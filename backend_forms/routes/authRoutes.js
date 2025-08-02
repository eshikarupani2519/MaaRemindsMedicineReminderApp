// const express = require("express");
// const bcrypt = require("bcryptjs");
// const User = require("../models/User");

// const router = express.Router();

// // REGISTER ROUTE
// router.post("/register", async (req, res) => {
//   try {
//     const { email, phone, fullName, password, confirmPassword, age, familyMemberName, familyMemberPhone } = req.body;

//     // Validation
//     if (!email || !phone || !fullName || !password || !confirmPassword || !age) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     if (password !== confirmPassword) {
//       return res.status(400).json({ message: "Passwords do not match" });
//     }

    
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "Email already registered" });
//     }

   
//     const hashedPassword = await bcrypt.hash(password, 10);

   
//     const newUser = new User({
//       email,
//       phone,
//       fullName,
//       password: hashedPassword,
//       age,
//       familyMemberName,
//       familyMemberPhone:familyMemberPh
//     });

//     await newUser.save();

//     res.status(201).json({ message: "User registered successfully" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// module.exports = router;
// const express = require("express");
// const bcrypt = require("bcryptjs");
// const User = require("../models/User");

// const router = express.Router();

// // REGISTER ROUTE
// router.post("/register", async (req, res) => {
//   try {
//     console.log("Received body:", req.body); 

//     const {
//       email,
//       phone,
//       fullName,
//       password,
//       confirmPassword,
//       age,
//       familyMemberName,
//       familyMemberPh 
//     } = req.body;

    
//     if (!email || !phone || !fullName || !password || !confirmPassword || !age) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     if (password !== confirmPassword) {
//       return res.status(400).json({ message: "Passwords do not match" });
//     }

    
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "Email already registered" });
//     }

   
//     const hashedPassword = await bcrypt.hash(password, 10);

 
//     const newUser = new User({
//       email,
//       phone,
//       fullName,
//       password: hashedPassword,
//       age,
//       familyMemberName,
//       familyMemberPhone: familyMemberPh 
//     });

//     await newUser.save();

//     res.status(201).json({ message: "User registered successfully" });
//   } catch (err) {
//     console.error("Error in register route:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });


// //login route
// router.post("/login",async(req,res)=>{
//   try{
//     const{email,password}=req.body;
//     if(!email || !password){
//       return res.status(400).json({message:"email and password are required"});

//     }
//     const user=await User.findOne({email});
//     if(!user){
//       return res.status(400).json({message:"invalid credentials"});
//     }

//     const isMatch=await bcrypt.compare(password,user.password);
//     if(!isMatch){
//        return res.status(400).json({message:"invalid credentials"});
//     }
//     res.status(200).json({message:"login successful",user});
//   }catch(err){
//     console.error("errror",err);
//         res.status(500).json({ message: "Server error" });

//   }
// })
// // Forgot Password Route
// router.post("/forgot-password", async (req, res) => {
//   try {
//     const { email, newPassword } = req.body;

//     if (!email || !newPassword) {
//       return res.status(400).json({ message: "Email and new password are required" });
//     }

//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(400).json({ message: "User not found" });
//     }

//     const hashedPassword = await bcrypt.hash(newPassword, 10);
//     user.password = hashedPassword;
//     await user.save();

//     res.status(200).json({ message: "Password updated successfully" });
//   } catch (err) {
//     console.error("Error in forgot password:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });



// module.exports = router;


const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const jwt = require("jsonwebtoken"); // <-- ADD THIS LINE

const router = express.Router();

// This secret must be IDENTICAL to the one in usersRoutes.js
const jwtSecret = 'ankaeshika'; // <-- ADD THIS LINE

// ... Your /register and /forgot-password routes remain the same ...

// UPDATED LOGIN ROUTE
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "email and password are required" });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "invalid credentials" });
    }

    // --- JWT CREATION LOGIC ---
    // Create a payload with the user's ID
    const payload = {
      id: user._id, // Use the user's ID to identify them
    };
    
    // Sign the token with the payload and secret key
    const token = jwt.sign(payload, jwtSecret, { expiresIn: '1h' }); 
    // expiresIn specifies how long the token is valid for

    // Send the token in the response
    res.status(200).json({ message: "login successful", token: token, user: user });
    // --- END JWT CREATION LOGIC ---

  } catch (err) {
    console.error("Error in login:", err);
    res.status(500).json({ message: "Server error" });
  }
});


module.exports = router;