import React, { memo } from 'react';
import ProductCard from './ProductCard';
import './ProductList.css';

const ProductList = memo(({ products, addToCart, onProductClick }) => {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📦</div>
        <h3>No Products Found</h3>
        <p>Try adjusting your search or filters</p>
      </div>
    );
  }
  
  return (
    <div className="product-list">
      <div className="product-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
            onProductClick={onProductClick}
          />
        ))}
      </div>
      
      <div className="product-count">
        Showing {products.length} product{products.length !== 1 ? 's' : ''}
      </div>
    </div>
  );
});

ProductList.displayName = 'ProductList';

export default ProductList;