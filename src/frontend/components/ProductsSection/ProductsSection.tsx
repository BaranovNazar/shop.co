import React, { useState, useEffect } from 'react';
import './ProductsSection.css';
import { api } from '../../../api/api';
import type { Good } from '../../../types/types';

// Импортируем фото товаров для fallback
import tshirtTape from "../../../assets/images/Frame 32-1.png";
import skinnyJeans1 from "../../../assets/images/Frame 32.png";
import checkeredShirt from "../../../assets/images/Frame 33-1.png";
import stripedTshirt from "../../../assets/images/Frame 33.png";
import verticalShirt from "../../../assets/images/Frame 34-1.png";
import courageTshirt from "../../../assets/images/Frame 34.png";
import bermudaShorts from "../../../assets/images/Frame 38.png";
import skinnyJeans from "../../../assets/images/Frame 38-1.png";

const ProductsSection = () => {
  const [newArrivals, setNewArrivals] = useState<Good[]>([]);
  const [topSelling, setTopSelling] = useState<Good[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      
      // Загружаем все товары
      const response = await api.searchGoods('');
      
      if (response.success && response.data) {
        const allGoods = response.data;
        
        // New Arrivals - берем первые 4 товара
        setNewArrivals(allGoods.slice(0, 4));
        
        // Top Selling - берем товары с лучшим рейтингом
        const sortedByRating = [...allGoods]
          .sort((a, b) => (b.rating || 0) - (a.rating || 0))
          .slice(0, 4);
        setTopSelling(sortedByRating);
        
      } else {
        // Если API не работает, используем fallback данные
      }
    } catch (error) {
      console.error('Error loading products:', error);
      // При ошибке используем fallback данные
    } finally {
      setLoading(false);
    }
  };



  // Fallback данные для Top Selling
  
  const handleProductClick = (goodId: number) => {
    // Навигация к странице товара
    window.location.href = `/product/${goodId}`;
  };

  const getFallbackImage = (index: number): string => {
    const images = [
      tshirtTape, skinnyJeans1, checkeredShirt, stripedTshirt,
      verticalShirt, courageTshirt, bermudaShorts, skinnyJeans
    ];
    return images[index % images.length];
  };

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    return (
      <div className="rating-stars">
        {'★'.repeat(fullStars)}
        {hasHalfStar && '★'}
        {'☆'.repeat(5 - fullStars - (hasHalfStar ? 1 : 0))}
        <span className="rating-value">({rating.toFixed(1)})</span>
      </div>
    );
  };

  const renderProductCard = (product: Good, index: number) => (
    <div 
      key={product.goodId} 
      className="product-card"
      onClick={() => handleProductClick(product.goodId)}
    >
      <div className="product-image">
        <img 
          src={product.photo || getFallbackImage(index)} 
          alt={product.goodName}
          className="product-img"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = getFallbackImage(index);
          }}
        />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.goodName}</h3>
        <div className="product-rating">
          {renderStars(product.rating || 0)}
        </div>
        <div className="product-price">
          ${product.price}
        </div>
      </div>
    </div>
  );

  const renderLoadingState = () => (
    <div className="products-grid">
      {[...Array(4)].map((_, index) => (
        <div key={index} className="product-card loading">
          <div className="product-image skeleton"></div>
          <div className="product-info">
            <div className="skeleton-line skeleton-title"></div>
            <div className="skeleton-line skeleton-rating"></div>
            <div className="skeleton-line skeleton-price"></div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderProductsGrid = (products: Good[]) => (
    <div className="products-grid">
      {products.map((product, index) => renderProductCard(product, index))}
    </div>
  );

  return (
    <div className="products-section">
      {/* NEW ARRIVALS Section */}
      <section className="products-category">
        <div className="category-header">
          <h2 className="category-title">NEW ARRIVALS</h2>
        </div>
        
        <div className="category-content">
          {loading ? renderLoadingState() : renderProductsGrid(newArrivals)}
        </div>
      </section>

      {/* TOP SELLING Section */}
      <section className="products-category">
        <div className="category-header">
          <h2 className="category-title">TOP SELLING</h2>
        </div>
        
        <div className="category-content">
          {loading ? renderLoadingState() : renderProductsGrid(topSelling)}
        </div>
      </section>
    </div>
  );
};

export default ProductsSection;