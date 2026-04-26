const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  firebaseUid: { type: String, required: true, unique: true },
  name:        { type: String, required: true },
  email:       { type: String, required: true, unique: true },
  phone:       { type: String, default: "" },
  photoURL:    { type: String, default: "" },
  provider:    { type: String, enum: ["email", "google"], default: "email" },
  address: {
    street: { type: String, default: "" },
    city:   { type: String, default: "" },
    area:   { type: String, default: "" },
  },
  role:      { type: String, enum: ["customer", "admin"], default: "customer" },
  isActive:  { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
