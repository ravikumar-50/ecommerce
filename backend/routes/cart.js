const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const auth = require('../middleware/auth');

// @route   GET /api/cart
// @desc    Get user's cart items
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    
    // If cart doesn't exist, create an empty one for the user
    if (!cart) {
      cart = new Cart({ user: req.user.id, items: [] });
      await cart.save();
    }

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving cart', error: error.message });
  }
});

// @route   POST /api/cart
// @desc    Sync / Update user's cart items
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { items } = req.body;

    if (!Array.isArray(items)) {
      return res.status(400).json({ message: 'Items should be a valid array' });
    }

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = new Cart({
        user: req.user.id,
        items: items.map(item => ({
          product: item.product || item.product._id,
          quantity: item.quantity
        }))
      });
    } else {
      cart.items = items.map(item => ({
        product: item.product._id || item.product,
        quantity: item.quantity
      }));
    }

    await cart.save();
    
    // Retrieve populated updated cart
    const populatedCart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    res.json(populatedCart);
  } catch (error) {
    res.status(500).json({ message: 'Server error updating cart', error: error.message });
  }
});

module.exports = router;
