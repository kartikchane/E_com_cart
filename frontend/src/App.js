import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import CheckoutForm from './components/CheckoutForm';
import Receipt from './components/Receipt';
import { getCart } from './api/api';
import './App.css';

function App() {
  const [view, setView] = useState('products'); // 'products' or 'cart'
  const [cartItemCount, setCartItemCount] = useState(0);
  const [cartUpdated, setCartUpdated] = useState(0);
  const [showCheckout, setShowCheckout] = useState(false);
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    fetchCartCount();
  }, []);

  const fetchCartCount = async () => {
    try {
      const response = await getCart();
      setCartItemCount(response.data.itemCount);
    } catch (err) {
      console.error('Error fetching cart count:', err);
    }
  };

  const handleCartUpdate = () => {
    setCartUpdated(prev => prev + 1);
    fetchCartCount();
  };

  const handleViewCart = () => {
    setView('cart');
  };

  const handleViewProducts = () => {
    setView('products');
  };

  const handleCheckout = () => {
    setShowCheckout(true);
  };

  const handleCheckoutSuccess = (receiptData) => {
    setReceipt(receiptData);
    setShowCheckout(false);
    handleCartUpdate();
  };

  const handleCloseReceipt = () => {
    setReceipt(null);
    setView('products');
  };

  return (
    <div className="App">
      <Header cartItemCount={cartItemCount} onViewCart={handleViewCart} />
      
      <main className="main-content">
        <div className="view-switcher">
          <button
            className={`view-btn ${view === 'products' ? 'active' : ''}`}
            onClick={handleViewProducts}
          >
            Products
          </button>
          <button
            className={`view-btn ${view === 'cart' ? 'active' : ''}`}
            onClick={handleViewCart}
          >
            Shopping Cart
          </button>
        </div>

        {view === 'products' ? (
          <ProductGrid onCartUpdate={handleCartUpdate} />
        ) : (
          <Cart
            cartUpdated={cartUpdated}
            onCartUpdate={handleCartUpdate}
            onCheckout={handleCheckout}
          />
        )}
      </main>

      {showCheckout && (
        <CheckoutForm
          onClose={() => setShowCheckout(false)}
          onSuccess={handleCheckoutSuccess}
        />
      )}

      {receipt && (
        <Receipt receipt={receipt} onClose={handleCloseReceipt} />
      )}

      <footer className="footer">
        <p>© 2025 Vibe Commerce - Mock E-Commerce Application</p>
      </footer>
    </div>
  );
}

export default App;
