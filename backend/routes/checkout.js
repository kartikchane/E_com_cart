const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');

// @route   POST /api/checkout
// @desc    Process checkout and return receipt
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }

    const cart = await Cart.findOne({ userId: 'guest-user' });
    
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    // Generate mock receipt
    const receipt = {
      orderId: `ORD-${Date.now()}`,
      customerName: name,
      customerEmail: email,
      items: cart.items.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        subtotal: item.price * item.quantity,
      })),
      total: cart.total,
      timestamp: new Date().toISOString(),
      status: 'completed',
      message: 'Order placed successfully! This is a mock checkout.',
    };

    // Clear cart after successful checkout
    cart.items = [];
    await cart.save();

    res.json(receipt);
  } catch (error) {
    res.status(500).json({ message: 'Checkout failed', error: error.message });
  }
});

module.exports = router;
