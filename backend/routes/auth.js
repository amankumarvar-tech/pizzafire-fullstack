const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { verifyToken } = require("../middleware/auth");

// POST /api/auth/register - Called after Firebase signup to save user in MongoDB
router.post("/register", verifyToken, async (req, res) => {
  try {
    const { name, phone, provider } = req.body;
    const { uid, email, picture } = req.user;

    let user = await User.findOne({ firebaseUid: uid });
    if (user) {
      return res.json({ success: true, message: "User already exists", user });
    }

    user = await User.create({
      firebaseUid: uid,
      name: name || req.user.name || "Pizza Lover",
      email: email,
      phone: phone || "",
      photoURL: picture || "",
      provider: provider || "email",
    });

    res.status(201).json({ success: true, message: "User registered!", user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/auth/profile - Get current user profile
router.get("/profile", verifyToken, async (req, res) => {
  try {
    const user = await User.findOne({ firebaseUid: req.user.uid });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/auth/profile - Update user profile
router.put("/profile", verifyToken, async (req, res) => {
  try {
    const { name, phone, address } = req.body;
    const user = await User.findOneAndUpdate(
      { firebaseUid: req.user.uid },
      { name, phone, address },
      { new: true }
    );
    res.json({ success: true, message: "Profile updated!", user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
