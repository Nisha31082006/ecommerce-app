const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const Product = require('../models/Product');

// GET /api/cart/validate - validate cart items against current stock/prices
router.post('/validate', protect, async (req, res) => {
  try {
    const { items } = req.body;
    const validated = [];
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (product) {
        validated.push({
          product: product._id,
          name: product.name,
          price: product.price,
          image: product.image,
          stock: product.stock,
          quantity: Math.min(item.quantity, product.stock),
        });
      }
    }
    res.json(validated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
