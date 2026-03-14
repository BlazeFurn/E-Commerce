import React from 'react';
import { Link } from 'react-router-dom';
import { useGlobalContext } from '../context/GlobalContext';

const ProductCard = ({ product }) => {
  const { addToCart, addToWishlist, user } = useGlobalContext();

  const isWishlisted = user?.wishlist?.some(item => item.id === product.id);

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
      </Link>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title" title={product.name}>{product.name}</h3>
        <p className="product-price">${product.price.toFixed(2)}</p>
        
        <div className="product-actions">
          <button 
            className="btn btn-primary" 
            style={{ flex: 1 }} 
            onClick={() => addToCart(product.id)}
          >
            Add to Cart
          </button>
          <button 
            className={`btn-icon ${isWishlisted ? 'text-danger' : ''}`}
            onClick={() => addToWishlist(product.id)}
            style={{ color: isWishlisted ? 'var(--danger)' : 'var(--text-muted)' }}
          >
            ♥
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
