const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @route   GET /api/cart
// @desc    Get cart items and total
// @access  Public
router.get('/', async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: 'guest-user' });
    
    if (!cart) {
      cart = new Cart({ userId: 'guest-user', items: [] });
      await cart.save();
    }
    
    res.json({
      items: cart.items,
      total: cart.total,
      itemCount: cart.items.reduce((acc, item) => acc + item.quantity, 0),
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   POST /api/cart
// @desc    Add item to cart
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({ message: 'Product ID is required' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    let cart = await Cart.findOne({ userId: 'guest-user' });
    
    if (!cart) {
      cart = new Cart({ userId: 'guest-user', items: [] });
    }

    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (existingItemIndex > -1) {
      // Update quantity
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // Add new item
      cart.items.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity,
      });
    }

    await cart.save();

    res.json({
      message: 'Item added to cart',
      items: cart.items,
      total: cart.total,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/cart/:id
// @desc    Update cart item quantity
// @access  Public
router.put('/:id', async (req, res) => {
  try {
    const { quantity } = req.body;
    const itemId = req.params.id;

    if (quantity < 1) {
      return res.status(400).json({ message: 'Quantity must be at least 1' });
    }

    const cart = await Cart.findOne({ userId: 'guest-user' });
    
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const item = cart.items.id(itemId);
    if (!item) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    item.quantity = quantity;
    await cart.save();

    res.json({
      message: 'Cart updated',
      items: cart.items,
      total: cart.total,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/cart/:id
// @desc    Remove item from cart
// @access  Public
router.delete('/:id', async (req, res) => {
  try {
    const itemId = req.params.id;
    const cart = await Cart.findOne({ userId: 'guest-user' });
    
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    // Remove item using MongoDB's pull method
    cart.items.pull(itemId);
    await cart.save();

    res.json({
      message: 'Item removed from cart',
      items: cart.items,
      total: cart.total,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/cart
// @desc    Clear cart
// @access  Public
router.delete('/', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: 'guest-user' });
    
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = [];
    await cart.save();

    res.json({
      message: 'Cart cleared',
      items: [],
      total: 0,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
