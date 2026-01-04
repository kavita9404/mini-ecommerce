import React, { memo } from 'react';
import CartItem from './CartItem';
import './Cart.css';

const Cart = memo(({
  cart,
  removeFromCart,
  updateQuantity,
  clearCart,
  totalItems,
  totalPrice
}) => {
  if (cart.length === 0) {
    return (
      <div className="cart empty-cart">
        <h2 className="cart-title">🛒 Your Cart</h2>
        <div className="empty-cart-message">
          <div className="empty-cart-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Add some products to get started!</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="cart">
      <div className="cart-header">
        <h2 className="cart-title">🛒 Your Cart ({totalItems} items)</h2>
        <button
          onClick={clearCart}
          className="clear-cart-btn"
          aria-label="Clear entire cart"
        >
          Clear All
        </button>
      </div>
      
      <div className="cart-items">
        {cart.map(item => (
          <CartItem
            key={item.id}
            item={item}
            removeFromCart={removeFromCart}
            updateQuantity={updateQuantity}
          />
        ))}
      </div>
      
      <div className="cart-summary">
        <div className="summary-row">
          <span>Subtotal:</span>
          <span>${totalPrice}</span>
        </div>
        <div className="summary-row">
          <span>Shipping:</span>
          <span>Free</span>
        </div>
        <div className="summary-row total">
          <span>Total:</span>
          <span>${totalPrice}</span>
        </div>
        
        <button className="checkout-btn">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
});

Cart.displayName = 'Cart';

export default Cart;