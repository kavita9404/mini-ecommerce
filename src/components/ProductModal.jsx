import React, { memo, useEffect } from 'react';
import './ProductModal.css';

const ProductModal = memo(({ product, onClose, addToCart }) => {
  const { title, price, category, description, image, stock, inStock } = product;
  
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);
  
  const handleAddToCart = () => {
    addToCart(product);
    onClose();
  };
  
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };
  
  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal" role="dialog" aria-labelledby="modal-title">
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          ×
        </button>
        
        <div className="modal-content">
          <div className="modal-image">
            <img src={image} alt={title} />
          </div>
          
          <div className="modal-details">
            <h2 id="modal-title" className="modal-title">{title}</h2>
            
            <div className="modal-meta">
              <span className="modal-category">{category}</span>
              <span className={`modal-stock ${inStock ? 'in-stock' : 'out-of-stock'}`}>
                {inStock ? `In Stock (${stock})` : 'Out of Stock'}
              </span>
            </div>
            
            <p className="modal-price">${price.toFixed(2)}</p>
            
            <div className="modal-description">
              <h3>Description</h3>
              <p>{description}</p>
            </div>
            
            <div className="modal-actions">
              <button
                className="modal-add-to-cart"
                onClick={handleAddToCart}
                disabled={!inStock}
              >
                {inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
              <button
                className="modal-close-btn"
                onClick={onClose}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

ProductModal.displayName = 'ProductModal';

export default ProductModal;