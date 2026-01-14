import React from 'react';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import LoginForm from '../components/LoginForm/LoginForm';
import '../App.css';

const LoginPage = () => {
  return (
    <div className="login-page">
      <Header />
      <div className="login-container">
        <LoginForm />
      </div>
      <Footer />
    </div>
  );
};

export default LoginPage;