const Product = require('../models/Product');

const mockProducts = [
  {
    name: 'Wireless Headphones',
    price: 79.99,
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    category: 'Electronics',
    stock: 50,
  },
  {
    name: 'Smart Watch',
    price: 249.99,
    description: 'Fitness tracker with heart rate monitor and GPS',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    category: 'Electronics',
    stock: 30,
  },
  {
    name: 'Laptop Backpack',
    price: 49.99,
    description: 'Durable backpack with padded laptop compartment',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    category: 'Accessories',
    stock: 100,
  },
  {
    name: 'USB-C Hub',
    price: 34.99,
    description: '7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader',
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400',
    category: 'Electronics',
    stock: 75,
  },
  {
    name: 'Bluetooth Speaker',
    price: 59.99,
    description: 'Portable waterproof speaker with 12-hour battery',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
    category: 'Electronics',
    stock: 60,
  },
  {
    name: 'Phone Case',
    price: 19.99,
    description: 'Shockproof protective case with wireless charging support',
    image: 'https://images.unsplash.com/photo-1601593346740-925612772716?w=400',
    category: 'Accessories',
    stock: 200,
  },
  {
    name: 'Wireless Mouse',
    price: 29.99,
    description: 'Ergonomic wireless mouse with adjustable DPI',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
    category: 'Electronics',
    stock: 80,
  },
  {
    name: 'Desk Lamp',
    price: 39.99,
    description: 'LED desk lamp with adjustable brightness and color temperature',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
    category: 'Home',
    stock: 45,
  },
  {
    name: 'Water Bottle',
    price: 24.99,
    description: 'Insulated stainless steel water bottle, 32oz',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
    category: 'Accessories',
    stock: 150,
  },
  {
    name: 'Yoga Mat',
    price: 34.99,
    description: 'Premium non-slip yoga mat with carrying strap',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400',
    category: 'Fitness',
    stock: 40,
  },
];

const seedProducts = async () => {
  try {
    // Clear existing products
    await Product.deleteMany({});
    
    // Insert mock products
    await Product.insertMany(mockProducts);
    
    console.log('✅ Mock products seeded successfully');
  } catch (error) {
    console.error('❌ Error seeding products:', error);
  }
};

module.exports = seedProducts;
