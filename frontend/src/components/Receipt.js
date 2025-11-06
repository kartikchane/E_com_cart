import React from 'react';
import './Receipt.css';

const Receipt = ({ receipt, onClose }) => {
  return (
    <div className="receipt-modal-overlay" onClick={onClose}>
      <div className="receipt-modal" onClick={(e) => e.stopPropagation()}>
        <div className="receipt-header">
          <div className="success-icon">✓</div>
          <h2>Order Successful!</h2>
          <p className="receipt-subtitle">{receipt.message}</p>
        </div>
        
        <div className="receipt-content">
          <div className="receipt-info">
            <div className="info-row">
              <span className="label">Order ID:</span>
              <span className="value">{receipt.orderId}</span>
            </div>
            <div className="info-row">
              <span className="label">Customer:</span>
              <span className="value">{receipt.customerName}</span>
            </div>
            <div className="info-row">
              <span className="label">Email:</span>
              <span className="value">{receipt.customerEmail}</span>
            </div>
            <div className="info-row">
              <span className="label">Date:</span>
              <span className="value">
                {new Date(receipt.timestamp).toLocaleString()}
              </span>
            </div>
          </div>
          
          <div className="receipt-items">
            <h3>Order Items</h3>
            {receipt.items.map((item, index) => (
              <div key={index} className="receipt-item">
                <div className="item-details">
                  <span className="item-name">{item.name}</span>
                  <span className="item-quantity">x{item.quantity}</span>
                </div>
                <span className="item-price">${item.subtotal.toFixed(2)}</span>
              </div>
            ))}
          </div>
          
          <div className="receipt-total">
            <span className="total-label">Total Amount:</span>
            <span className="total-amount">${receipt.total.toFixed(2)}</span>
          </div>
        </div>
        
        <div className="receipt-footer">
          <button className="close-receipt-btn" onClick={onClose}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default Receipt;
