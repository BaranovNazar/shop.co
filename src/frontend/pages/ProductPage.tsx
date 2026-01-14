import React from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/Header/Header';
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';
import ProductDetail from '../components/ProductDetail/ProductDetail';
import Reviews from '../components/Reviews/Reviews';
import RelatedProducts from '../components/RelatedProducts/RelatedProducts';
import Footer from '../components/Footer/Footer';
import '../App.css';

const ProductPage = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="app">
      <Header />
      <div className="page-container">
        <Breadcrumbs productId={id} />
        <ProductDetail />
        <Reviews productId={id} />
        <RelatedProducts productId={id} />
      </div>
      <Footer />
    </div>
  );
};

export default ProductPage;