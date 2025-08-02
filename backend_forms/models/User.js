const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  phone: { type: Number, required: true },
  fullName: { type: String, required: true },
  password: { type: String, required: true },
  age: { type: Number, required: true },
  familyMemberName: { type: String },
  familyMemberPhone: { type: String },
});

module.exports = mongoose.model("User", userSchema);