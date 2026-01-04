import React, { memo } from 'react';

const ProductCard = memo(({ product, addToCart, onProductClick }) => {
  const { id, title, price, category, image, stock, inStock } = product;
  
  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (inStock) {
      addToCart(product);
    }
  };
  
  return (
    <div 
      className="product-card"
      onClick={() => onProductClick(product)}
      data-testid={`product-${id}`}
    >
      <div className="product-image">
        <img src={image} alt={title} loading="lazy" />
        {!inStock && <div className="out-of-stock-badge">Out of Stock</div>}
      </div>
      
      <div className="product-info">
        <h3 className="product-title">{title}</h3>
        <p className="product-category">{category}</p>
        <div className="product-price-stock">
          <span className="product-price">${price.toFixed(2)}</span>
          <span className={`stock-status ${inStock ? 'in-stock' : 'out-of-stock'}`}>
            {inStock ? `In Stock (${stock})` : 'Out of Stock'}
          </span>
        </div>
        
        <button
          className={`add-to-cart-btn ${!inStock ? 'disabled' : ''}`}
          onClick={handleAddToCart}
          disabled={!inStock}
          aria-label={`Add ${title} to cart`}
        >
          {inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;