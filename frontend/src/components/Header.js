import React from 'react';
import './Header.css';

const Header = ({ cartItemCount, onViewCart }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <h1>🛍️ Vibe Commerce</h1>
        </div>
        <button className="cart-button" onClick={onViewCart}>
          <span className="cart-icon">🛒</span>
          <span className="cart-text">Cart</span>
          {cartItemCount > 0 && (
            <span className="cart-badge">{cartItemCount}</span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
