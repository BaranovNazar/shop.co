import React, { useState, useEffect } from 'react';
import Header from '../components/Header/Header';
import BreadcrumbsCart from '../components/Breadcrumbs/BreadcrumbsCart';
import CartItems from '../components/CartItems/CartItems';
import OrderSummary from '../components/OrderSummary/OrderSummary';
import Footer from '../components/Footer/Footer';
import { api } from '../../api/api';
import '../App.css';

interface CartItem {
  position_id: number;
  good_id: number;
  user_id: number;
  quantity: number;
  total_price: number;
  good?: {
    good_id: number;
    good_name: string;
    price: number;
    size: string;
    color: string;
    photos?: { photo: string }[];
  };
}

const CartPage = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartUpdated, setCartUpdated] = useState(0);

  const loadCart = async () => {
    const user = JSON.parse(localStorage.getItem('user') || sessionStorage.getItem('user') || 'null');
    if (!user?.user_id) return;

    try {
      const result = await api.getCart(user.user_id);
      if (result.success && result.data) {
        setCartItems(result.data);
      }
    } catch (error) {
      console.error('Error loading cart:', error);
    }
  };

  useEffect(() => {
    loadCart();
  }, [cartUpdated]);

  const handleCartUpdate = () => {
    setCartUpdated(prev => prev + 1);
  };

  const getSubtotal = () => {
    return cartItems.reduce((total, item) => total + item.total_price, 0);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    alert('Proceeding to checkout!');
  };

  return (
    <div className="app">
      <Header />
      <div className="page-container">
        <BreadcrumbsCart />
        <div className="cart-layout">
          <CartItems onCartUpdate={handleCartUpdate} />
          <OrderSummary 
            subtotal={getSubtotal()} 
            onCheckout={handleCheckout}
          />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CartPage;