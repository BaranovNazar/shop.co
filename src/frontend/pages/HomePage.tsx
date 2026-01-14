import React from 'react';
import Header from '../components/Header/Header';
import Hero from '../components/Hero/Hero';
import Brands from '../components/Brands/Brands';
import ProductsSection from '../components/ProductsSection/ProductsSection';
import DressStyle from '../components/DressStyle/DressStyle';
import WebsiteReviews from '../components/WebsiteReviews/WebsiteReviews';
import Footer from '../components/Footer/Footer';
import '../App.css';

const HomePage = () => {
  return (
    <div className="app">
      <Header />
      <Hero />
      <Brands />
      <ProductsSection />
      <DressStyle />
      <WebsiteReviews />
      <Footer />
    </div>
  );
};

export default HomePage;