import React from 'react';
import './Breadcrumbs.css';

interface BreadcrumbsProps {
  productId?: string;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ productId }) => {
  return (
    <nav className="breadcrumbs">
      <a href="/" className="breadcrumb-link">Home</a>
      <span className="breadcrumb-separator">›</span>
      <a href="/casual" className="breadcrumb-link">Shop</a>
      <span className="breadcrumb-separator">›</span>
      <a href="/casual" className="breadcrumb-link">Men</a>
      <span className="breadcrumb-separator">›</span>
      <span className="breadcrumb-current">
        Product {productId || 'Details'}
      </span>
    </nav>
  );
};

export default Breadcrumbs;