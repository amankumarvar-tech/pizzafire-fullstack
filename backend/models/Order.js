const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({
  pizzaId:   Number,
  name:      String,
  emoji:     String,
  price:     Number,
  qty:       Number,
  subtotal:  Number,
});

const orderSchema = new mongoose.Schema({
  orderId:   { type: String, unique: true },
  userId:    { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  firebaseUid: String,
  customer: {
    name:    String,
    email:   String,
    phone:   String,
  },
  delivery: {
    address:      String,
    city:         String,
    area:         String,
    instructions: String,
    deliveryTime: String,
  },
  items:         [orderItemSchema],
  pricing: {
    subtotal:     Number,
    tax:          Number,
    deliveryFee:  { type: Number, default: 0 },
    total:        Number,
  },
  payment: {
    method:  { type: String, enum: ["cod", "card", "easypaisa"] },
    status:  { type: String, enum: ["pending", "paid", "failed"], default: "pending" },
  },
  status: {
    type: String,
    enum: ["placed", "confirmed", "preparing", "on_the_way", "delivered", "cancelled"],
    default: "placed",
  },
}, { timestamps: true });

// Auto-generate orderId before save
orderSchema.pre("save", function(next) {
  if (!this.orderId) {
    this.orderId = "PF" + Date.now().toString().slice(-6) + Math.floor(Math.random() * 100);
  }
  next();
});

module.exports = mongoose.model("Order", orderSchema);
