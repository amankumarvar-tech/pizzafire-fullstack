const express = require("express");
const router = express.Router();

const pizzaMenu = [
  { id: 1, name: "Margherita Classic", emoji: "🍕", price: 549, type: "veg",     desc: "Fresh tomato sauce, mozzarella & basil." },
  { id: 2, name: "Pepperoni Blast",    emoji: "🍕", price: 699, type: "non-veg", desc: "Loaded with crispy pepperoni slices." },
  { id: 3, name: "BBQ Chicken",        emoji: "🍕", price: 749, type: "non-veg", desc: "Smoky BBQ sauce, grilled chicken & cheddar." },
  { id: 4, name: "Veggie Supreme",     emoji: "🍕", price: 599, type: "veg",     desc: "Bell peppers, mushrooms, olives & extra cheese." },
  { id: 5, name: "Fire Spicy Special", emoji: "🔥", price: 799, type: "special", desc: "Double spice, jalapeños, habanero sauce!" },
  { id: 6, name: "Chicken Tikka",      emoji: "🍕", price: 729, type: "non-veg", desc: "Marinated tikka chicken & desi masala." },
  { id: 7, name: "Four Cheese",        emoji: "🧀", price: 679, type: "veg",     desc: "Mozzarella, cheddar, gouda & parmesan." },
  { id: 8, name: "PizzaFire Special",  emoji: "⭐", price: 849, type: "special", desc: "Our signature pizza — secret sauce & premium toppings." },
];

// GET /api/menu
router.get("/", (req, res) => {
  res.json({ success: true, menu: pizzaMenu });
});

module.exports = router;
