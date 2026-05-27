const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

// @route   POST /api/orders
// @desc    Create a new order (Checkout)
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { products, shippingAddress, totalAmount } = req.body;

    if (!products || products.length === 0) {
      return res.status(400).json({ message: 'No items in the order' });
    }

    if (!shippingAddress || !shippingAddress.name || !shippingAddress.address || !shippingAddress.phone) {
      return res.status(400).json({ message: 'Please provide full shipping details' });
    }

    // Double check stock levels and update stocks
    const orderItems = [];
    for (const item of products) {
      const dbProduct = await Product.findById(item.product._id || item.product);
      if (!dbProduct) {
        return res.status(404).json({ message: `Product ${item.name} not found` });
      }

      if (dbProduct.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for "${dbProduct.name}". Only ${dbProduct.stock} left.` });
      }

      // Decrement stock in database
      dbProduct.stock -= item.quantity;
      await dbProduct.save();

      orderItems.push({
        product: dbProduct._id,
        name: dbProduct.name,
        price: dbProduct.price,
        quantity: item.quantity
      });
    }

    // Create Order
    const newOrder = new Order({
      user: req.user.id,
      products: orderItems,
      shippingAddress,
      totalAmount,
      paymentMethod: 'Cash on Delivery' // Standard Mock Option
    });

    const savedOrder = await newOrder.save();

    // Clear user cart in DB
    await Cart.findOneAndUpdate({ user: req.user.id }, { items: [] });

    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(500).json({ message: 'Server error placing order', error: error.message });
  }
});

// @route   GET /api/orders
// @desc    Get logged in user orders
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving order history', error: error.message });
  }
});

// @route   GET /api/orders/all
// @desc    Get all orders (Admin only)
// @access  Private/Admin
router.get('/all', auth, admin, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching all orders', error: error.message });
  }
});

// @route   PUT /api/orders/:id/status
// @desc    Update order status (Admin only)
// @access  Private/Admin
router.put('/:id/status', auth, admin, async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Invalid order status' });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // If order was cancelled and is currently being marked as Cancelled from something else, we could optionally restore stock. Let's do that to be extremely professional!
    if (status === 'Cancelled' && order.status !== 'Cancelled') {
      for (const item of order.products) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity }
        });
      }
    }
    
    // If order was cancelled and is now reactivated, let's decrement stock back
    if (order.status === 'Cancelled' && status !== 'Cancelled') {
      for (const item of order.products) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: -item.quantity }
        });
      }
    }

    order.status = status;
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: 'Server error updating order status', error: error.message });
  }
});

module.exports = router;
