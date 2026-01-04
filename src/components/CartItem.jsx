import React, { memo } from 'react';

const CartItem = memo(({ item, removeFromCart, updateQuantity }) => {
  const { id, title, price, image, quantity, stock } = item;
  
  const handleQuantityChange = (e) => {
    const newQuantity = parseInt(e.target.value);
    if (!isNaN(newQuantity) && newQuantity >= 1) {
      updateQuantity(id, newQuantity);
    }
  };
  
  const handleIncrement = () => {
    updateQuantity(id, quantity + 1);
  };
  
  const handleDecrement = () => {
    if (quantity > 1) {
      updateQuantity(id, quantity - 1);
    } else {
      removeFromCart(id);
    }
  };
  
  return (
    <div className="cart-item" data-testid={`cart-item-${id}`}>
      <div className="cart-item-image">
        <img src={image} alt={title} />
      </div>
      
      <div className="cart-item-details">
        <h4 className="cart-item-title">{title}</h4>
        <p className="cart-item-price">${price.toFixed(2)} each</p>
        
        <div className="cart-item-controls">
          <div className="quantity-control">
            <button
              onClick={handleDecrement}
              className="quantity-btn"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <input
              type="number"
              min="1"
              max={stock}
              value={quantity}
              onChange={handleQuantityChange}
              className="quantity-input"
              aria-label="Quantity"
            />
            <button
              onClick={handleIncrement}
              className="quantity-btn"
              disabled={quantity >= stock}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          
          <button
            onClick={() => removeFromCart(id)}
            className="remove-item-btn"
            aria-label="Remove item from cart"
          >
            Remove
          </button>
        </div>
        
        <div className="cart-item-subtotal">
          <span>Subtotal:</span>
          <span>${(price * quantity).toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
});

CartItem.displayName = 'CartItem';

export default CartItem;