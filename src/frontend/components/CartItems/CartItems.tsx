import React, { useState, useEffect } from 'react';
import './CartItems.css';
import { api } from '../../../api/api';
import type { CartItem } from '../../../types/types';


interface CartItemsProps {
  onCartUpdate?: () => void;
}

const CartItems: React.FC<CartItemsProps> = ({ onCartUpdate }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingItems, setUpdatingItems] = useState<number[]>([]);

  const getCurrentUser = () => {
    const userFromLocal = localStorage.getItem('user');
    const userFromSession = sessionStorage.getItem('user');
    return JSON.parse(userFromLocal || userFromSession || 'null');
  };

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    const user = getCurrentUser();
    if (!user?.user_id) {
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const result = await api.getCart(user.user_id);
      if (result.success && result.data) {
        setCartItems(result.data);
      }
    } catch (error) {
      console.error('Error loading cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = async (goodId: number, newQuantity: number) => {
    const user = getCurrentUser();
    if (!user?.user_id) return;

    if (newQuantity < 1) {
      handleRemoveFromCart(goodId);
      return;
    }

    setUpdatingItems(prev => [...prev, goodId]);
    try {
      // Удаляем товар и добавляем с новым количеством
      await api.deleteFromCart(user.user_id, goodId);
      
      const item = cartItems.find(item => item.good_id === goodId);
      if (item && item.good) {
        const totalPrice = item.good.price * newQuantity;
        await api.addToCart(goodId, user.user_id, newQuantity, totalPrice);
        await loadCart();
        onCartUpdate?.();
      }
    } catch (error) {
      console.error('Error updating quantity:', error);
      alert('Error updating quantity');
    } finally {
      setUpdatingItems(prev => prev.filter(id => id !== goodId));
    }
  };

  const handleRemoveFromCart = async (goodId: number) => {
    const user = getCurrentUser();
    if (!user?.user_id) return;

    setUpdatingItems(prev => [...prev, goodId]);
    try {
      const result = await api.deleteFromCart(user.user_id, goodId);
      if (result.success) {
        await loadCart();
        onCartUpdate?.();
      } else {
        alert('Failed to remove product from cart');
      }
    } catch (error) {
      console.error('Error removing from cart:', error);
      alert('Error removing product from cart');
    } finally {
      setUpdatingItems(prev => prev.filter(id => id !== goodId));
    }
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.total_price, 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const user = getCurrentUser();

  if (loading) {
    return (
      <div className="cart-items">
        <h1 className="cart-title">Your Cart</h1>
        <div className="loading">Loading cart...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="cart-items">
        <h1 className="cart-title">Your Cart</h1>
        <div className="cart-empty">
          <p>Please login to view your cart</p>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart-items">
        <h1 className="cart-title">Your Cart</h1>
        <div className="cart-empty">
          <p>Your cart is empty</p>
          <a href="/" className="continue-shopping">Continue Shopping</a>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-items">
      <h1 className="cart-title">Your Cart ({getTotalItems()} items)</h1>
      
      <div className="cart-items-list">
        {cartItems.map((item) => (
          <div key={item.position_id} className="cart-item">
            <div className="item-image">
              {item.good?.photos?.[0] ? (
                <img 
                  src={item.good.photos[0].photo} 
                  alt={item.good.good_name}
                  className="item-img"
                />
              ) : (
                <div className="image-placeholder">🛍️</div>
              )}
            </div>
            
            <div className="item-details">
              <h3 className="item-name">{item.good?.good_name || 'Product'}</h3>
              <div className="item-options">
                <span className="item-size">Size: {item.good?.size || 'One Size'}</span>
                <span className="item-color">Color: {item.good?.color || 'Standard'}</span>
              </div>
              <div className="item-price">${item.good?.price || 0}</div>
            </div>
            
            <div className="item-quantity">
              <button 
                className="quantity-btn"
                onClick={() => handleQuantityChange(item.good_id, item.quantity - 1)}
                disabled={updatingItems.includes(item.good_id)}
              >
                -
              </button>
              <span className="quantity">{item.quantity}</span>
              <button 
                className="quantity-btn"
                onClick={() => handleQuantityChange(item.good_id, item.quantity + 1)}
                disabled={updatingItems.includes(item.good_id)}
              >
                +
              </button>
            </div>
            
            <div className="item-total">
              ${item.total_price.toFixed(2)}
            </div>
            
            <button 
              className="remove-btn"
              onClick={() => handleRemoveFromCart(item.good_id)}
              disabled={updatingItems.includes(item.good_id)}
            >
              {updatingItems.includes(item.good_id) ? '...' : '×'}
            </button>
          </div>
        ))}
      </div>

      <div className="cart-subtotal">
        <span>Subtotal:</span>
        <span>${getTotalPrice().toFixed(2)}</span>
      </div>
    </div>
  );
};

export default CartItems;