import React from 'react';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import RegistrationForm from '../components/RegistrationForm/RegistrationForm';
import '../App.css';

const RegistrationPage = () => {
  return (
    <div className="registration-page">
      <Header />
      <div className="registration-container">
        <RegistrationForm />
      </div>
      <Footer />
    </div>
  );
};

export default RegistrationPage;