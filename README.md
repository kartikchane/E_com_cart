# Vibe Commerce - Mock E-Commerce Shopping Cart

A full-stack e-commerce shopping cart application built with React, Node.js/Express, and MongoDB. This project demonstrates a complete online shopping experience with product browsing, cart management, and mock checkout functionality.

## 🚀 Features

### Backend API
- **GET /api/products** - Fetch all products (10 mock items with images)
- **POST /api/cart** - Add items to cart with quantity management
- **GET /api/cart** - Retrieve cart items and total
- **PUT /api/cart/:id** - Update item quantity
- **DELETE /api/cart/:id** - Remove specific item from cart
- **POST /api/checkout** - Process mock checkout and generate receipt

### Frontend Features
- 📦 Product grid with 10 mock products
- 🛒 Shopping cart with add/remove/update functionality
- 💳 Checkout form with validation (name & email)
- 🧾 Mock receipt generation with order details
- 📱 Fully responsive design for mobile and desktop
- ⚡ Real-time cart updates
- 🎨 Modern, clean UI with gradient themes

### Additional Features (Bonus)
- ✅ MongoDB persistence for cart data
- ✅ Comprehensive error handling across all endpoints
- ✅ Mock user system (guest-user)
- ✅ Automatic cart total calculation
- ✅ Product images from Unsplash
- ✅ Quantity controls with validation
- ✅ Toast notifications for user actions

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Frontend
- **React** - UI library
- **Axios** - HTTP client
- **CSS3** - Styling with responsive design
- **React Hooks** - State management

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** - Comes with Node.js

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd "Mock E-Com Cart"
```

### 2. Set Up MongoDB

Make sure MongoDB is running on your system:

**Windows:**
```powershell
# Start MongoDB service
net start MongoDB
```

**Mac/Linux:**
```bash
# Start MongoDB
sudo systemctl start mongod
# or
brew services start mongodb-community
```

Verify MongoDB is running by connecting to it:
```powershell
mongosh
```

### 3. Backend Setup

```powershell
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# The .env file is already configured with:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/vibe-commerce
# NODE_ENV=development

# Start the backend server
npm start
```

The backend server will start on **http://localhost:5000**

**Expected Output:**
```
🚀 Server running on port 5000
📍 API available at http://localhost:5000/api
MongoDB Connected: localhost
✅ Mock products seeded successfully
```

### 4. Frontend Setup

Open a new terminal window:

```powershell
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the React development server
npm start
```

The frontend will start on **http://localhost:3000** and automatically open in your browser.

## 🧪 Testing the Application

### Manual Testing Flow:

1. **View Products**
   - Open http://localhost:3000
   - You should see 10 products displayed in a grid

2. **Add to Cart**
   - Click "Add to Cart" on any product
   - Cart badge in header should update

3. **View Cart**
   - Click the Cart button in the header
   - Or use the "Shopping Cart" view switcher

4. **Manage Cart**
   - Increase/decrease quantities using +/- buttons
   - Remove items using the "Remove" button
   - Verify total updates automatically

5. **Checkout**
   - Click "Proceed to Checkout"
   - Fill in name and email
   - Click "Place Order"

6. **View Receipt**
   - Receipt modal appears with order details
   - Order ID, items, and total are displayed
   - Cart is automatically cleared

### API Testing with cURL:

```powershell
# Get all products
curl http://localhost:5000/api/products

# Get cart
curl http://localhost:5000/api/cart

# Add to cart (replace PRODUCT_ID with actual ID from products)
curl -X POST http://localhost:5000/api/cart -H "Content-Type: application/json" -d '{\"productId\":\"PRODUCT_ID\",\"quantity\":2}'

# Checkout
curl -X POST http://localhost:5000/api/checkout -H "Content-Type: application/json" -d '{\"name\":\"John Doe\",\"email\":\"john@example.com\"}'
```

## 📁 Project Structure

```
Mock E-Com Cart/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── models/
│   │   ├── Product.js            # Product schema
│   │   └── Cart.js               # Cart schema
│   ├── routes/
│   │   ├── products.js           # Product routes
│   │   ├── cart.js               # Cart routes
│   │   └── checkout.js           # Checkout routes
│   ├── seed/
│   │   └── seedProducts.js       # Mock product data
│   ├── .env                      # Environment variables
│   ├── .gitignore
│   ├── package.json
│   └── server.js                 # Main server file
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── api/
    │   │   └── api.js            # API client
    │   ├── components/
    │   │   ├── Header.js         # Navigation header
    │   │   ├── Header.css
    │   │   ├── ProductCard.js    # Individual product
    │   │   ├── ProductCard.css
    │   │   ├── ProductGrid.js    # Products list
    │   │   ├── ProductGrid.css
    │   │   ├── Cart.js           # Shopping cart
    │   │   ├── Cart.css
    │   │   ├── CheckoutForm.js   # Checkout modal
    │   │   ├── CheckoutForm.css
    │   │   ├── Receipt.js        # Order receipt
    │   │   └── Receipt.css
    │   ├── App.js                # Main app component
    │   ├── App.css
    │   ├── index.js              # React entry point
    │   └── index.css
    ├── .gitignore
    └── package.json
```

## 🔌 API Endpoints

### Products
- **GET** `/api/products` - Get all products
- **GET** `/api/products/:id` - Get single product

### Cart
- **GET** `/api/cart` - Get cart items and total
- **POST** `/api/cart` - Add item to cart
  ```json
  {
    "productId": "string",
    "quantity": 1
  }
  ```
- **PUT** `/api/cart/:id` - Update item quantity
  ```json
  {
    "quantity": 2
  }
  ```
- **DELETE** `/api/cart/:id` - Remove item from cart
- **DELETE** `/api/cart` - Clear entire cart

### Checkout
- **POST** `/api/checkout` - Process checkout
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com"
  }
  ```

## 🎨 UI/UX Features

- **Responsive Design** - Works on desktop, tablet, and mobile
- **Modern Gradient Theme** - Purple/blue gradient header with clean white cards
- **Smooth Animations** - Hover effects, modal transitions
- **User Feedback** - Loading states, error messages, success notifications
- **Accessibility** - Proper form labels, semantic HTML

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Error:**
```
Make sure MongoDB is running:
- Windows: net start MongoDB
- Mac: brew services start mongodb-community
- Linux: sudo systemctl start mongod
```

**Port Already in Use:**
```
Change PORT in backend/.env file
```

### Frontend Issues

**API Connection Error:**
```
1. Ensure backend is running on port 5000
2. Check proxy setting in frontend/package.json
3. Clear browser cache and restart
```

**Dependencies Error:**
```powershell
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

## 🚀 Deployment

### Backend Deployment (Example: Heroku)
1. Add Procfile: `web: node server.js`
2. Set environment variables in hosting platform
3. Use MongoDB Atlas for database

### Frontend Deployment (Example: Vercel/Netlify)
1. Build the app: `npm run build`
2. Deploy the `build` folder
3. Update API_BASE_URL in api.js to production backend URL

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vibe-commerce
NODE_ENV=development
```

### Frontend (optional .env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🔐 Security Notes

This is a **mock application** for demonstration purposes:
- No real payment processing
- Simple authentication (guest user only)
- Not production-ready security
- No HTTPS enforcement

For production use, implement:
- User authentication (JWT/OAuth)
- Payment gateway integration
- Input sanitization
- Rate limiting
- HTTPS/SSL certificates

## 📄 License

This project is created for Vibe Commerce screening purposes.

## 👥 Author

Created as a full-stack coding assignment for Vibe Commerce.

## 🙏 Acknowledgments

- Product images from [Unsplash](https://unsplash.com)
- Icons and emojis for UI elements
- MongoDB, Express, React, Node.js communities

---

**Happy Shopping! 🛍️**
