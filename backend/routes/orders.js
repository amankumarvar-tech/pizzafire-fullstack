const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const User = require("../models/User");
const { verifyToken } = require("../middleware/auth");

// POST /api/orders - Place a new order
router.post("/", verifyToken, async (req, res) => {
  try {
    const { customer, delivery, items, pricing, payment } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: "Cart is empty!" });
    }

    const order = await Order.create({
      userId: req.user.uid,
      firebaseUid: req.user.uid,
      customer,
      delivery,
      items,
      pricing,
      payment,
      status: "placed",
    });

    res.status(201).json({ success: true, message: "Order placed! 🔥", order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/orders/my - Get logged in user's orders
router.get("/my", verifyToken, async (req, res) => {
  try {
    const orders = await Order.find({ firebaseUid: req.user.uid }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/orders/:id - Get single order
router.get("/:id", verifyToken, async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.id, firebaseUid: req.user.uid });
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/orders - Admin: get ALL orders
router.get("/", verifyToken, async (req, res) => {
  try {
    const dbUser = await User.findOne({ firebaseUid: req.user.uid });
    if (!dbUser || dbUser.role !== "admin") {
      return res.status(403).json({ success: false, message: "Admins only!" });
    }
    const orders = await Order.find().sort({ createdAt: -1 }).limit(100);
    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH /api/orders/:id/status - Admin: update order status
router.patch("/:id/status", verifyToken, async (req, res) => {
  try {
    const dbUser = await User.findOne({ firebaseUid: req.user.uid });
    if (!dbUser || dbUser.role !== "admin") {
      return res.status(403).json({ success: false, message: "Admins only!" });
    }
    const order = await Order.findOneAndUpdate(
      { orderId: req.params.id },
      { status: req.body.status },
      { new: true }
    );
    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
