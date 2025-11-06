const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  name: String,
  price: Number,
  image: String,
  quantity: {
    type: Number,
    required: true,
    min: 1,
    default: 1,
  },
});

const cartSchema = new mongoose.Schema({
  userId: {
    type: String,
    default: 'guest-user', // Mock user for demo
  },
  items: [cartItemSchema],
  total: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

// Calculate total before saving
cartSchema.pre('save', function(next) {
  this.total = this.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  next();
});

module.exports = mongoose.model('Cart', cartSchema);
