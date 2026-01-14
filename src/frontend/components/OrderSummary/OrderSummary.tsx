import React from 'react';
import './OrderSummary.css';
import type { OrderSummaryProps } from '../../../types/types';

const OrderSummary: React.FC<OrderSummaryProps> = ({ subtotal, onCheckout }) => {
  const discount = subtotal * 0.2; // 20% скидка
  const deliveryFee = 15;
  const total = subtotal - discount + deliveryFee;

  const handleCheckout = () => {
    onCheckout?.();
    alert('Checkout functionality coming soon!');
  };

  return (
    <div className="order-summary">
      <h2 className="summary-title">Order Summary</h2>
      
      <div className="summary-details">
        <div className="summary-row">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        
        <div className="summary-row discount">
          <span>Discount (-20%)</span>
          <span>-${discount.toFixed(2)}</span>
        </div>
        
        <div className="summary-row">
          <span>Delivery Fee</span>
          <span>${deliveryFee.toFixed(2)}</span>
        </div>
        
        <div className="summary-total">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
      
      <div className="promo-code">
        <input 
          type="text" 
          placeholder="Add promo code"
          className="promo-input"
        />
        <button className="apply-btn">Apply</button>
      </div>
      
      <button className="checkout-btn" onClick={handleCheckout}>
        Go to Checkout
      </button>
    </div>
  );
};

export default OrderSummary;