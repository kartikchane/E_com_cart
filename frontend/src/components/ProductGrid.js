import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { getProducts, addToCart } from '../api/api';
import './ProductGrid.css';

const ProductGrid = ({ onCartUpdate }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addingProducts, setAddingProducts] = useState({});

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await getProducts();
      setProducts(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load products. Please try again later.');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (productId) => {
    try {
      setAddingProducts(prev => ({ ...prev, [productId]: true }));
      await addToCart(productId, 1);
      onCartUpdate();
    } catch (err) {
      console.error('Error adding to cart:', err);
      alert('Failed to add item to cart. Please try again.');
    } finally {
      setAddingProducts(prev => ({ ...prev, [productId]: false }));
    }
  };

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="product-grid-container">
      <h2>Our Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            onAddToCart={handleAddToCart}
            isAdding={addingProducts[product._id]}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
