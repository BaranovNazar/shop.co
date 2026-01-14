import React from 'react';
import './ProductsGrid.css';
import type { Good } from '../../../types/types';
// Импортируем картинки товаров для fallback
import gradientTshirt from '../../../assets/images/gradient-graphic-tshirt.png';
import poloTipping from '../../../assets/images/polo-tipping-details.png';
import blackStriped from '../../../assets/images/black-striped-tshirt.png';
import skinnyJeans from '../../../assets/images/skinny-fit-jeans.png';
import checkeredShirt from '../../../assets/images/checkered-shirt.png';
import sleeveStriped from '../../../assets/images/steve-striped-tshirt.png';
import verticalShirt from '../../../assets/images/vertical-striped-shirt.png';
import courageTshirt from '../../../assets/images/courage-graphic-tshirt.png';
import bermudaShorts from '../../../assets/images/loose-fit-bermuda-shorts.png';

interface ProductsGridProps {
  goods: Good[]; // Сделал обязательным
  loading?: boolean;
  onProductClick?: (goodId: number) => void;
  title?: string;
  showRating?: boolean;
  emptyMessage?: string;
}

const ProductsGrid: React.FC<ProductsGridProps> = ({ 
  goods, // Теперь обязательный параметр
  loading = false, 
  onProductClick,
  title = "Products",
  showRating = true,
  emptyMessage = "No products found"
}) => {
  // Функция для получения fallback изображения
  const getFallbackImage = (goodId: number) => {
    const images: { [key: number]: string } = {
      1: gradientTshirt,
      2: poloTipping,
      3: blackStriped,
      4: skinnyJeans,
      5: checkeredShirt,
      6: sleeveStriped,
      7: verticalShirt,
      8: courageTshirt,
      9: bermudaShorts,
    };
    return images[goodId] || gradientTshirt;
  };

  if (loading) {
    return (
      <div className="products-grid-section">
        <div className="section-header">
          <h1 className="page-title">{title}</h1>
        </div>
        <div className="loading-message">Loading products...</div>
      </div>
    );
  }

  // Если товаров нет, показываем сообщение
  if (!goods || goods.length === 0) {
    return (
      <div className="products-grid-section">
        <div className="section-header">
          <h1 className="page-title">{title}</h1>
        </div>
        <div className="empty-message">{emptyMessage}</div>
      </div>
    );
  }

  return (
    <div className="products-grid-section">
      <div className="section-header">
        <h1 className="page-title">{title}</h1>
        <div className="products-count">Found {goods.length} products</div>
      </div>
      
      <div className="products-grid">
        {goods.map((good) => (
          <div 
            key={good.goodId} 
            className="product-card"
            onClick={() => onProductClick && onProductClick(good.goodId)}
          >
            <div className="product-image">
              <img 
                src={good.photo || getFallbackImage(good.goodId)} 
                alt={good.goodName}
                className="product-img"
                onError={(e) => {
                  // Если фото не загружается, используем fallback
                  const target = e.target as HTMLImageElement;
                  target.src = getFallbackImage(good.goodId);
                }}
              />
            </div>
            
            <div className="product-info">
              <h3 className="product-name">{good.goodName}</h3>
              
              {showRating && good.rating > 0 && (
                <div className="product-rating">
                  {'★'.repeat(Math.round(good.rating))}
                  {'☆'.repeat(5 - Math.round(good.rating))}
                  <span className="rating-value">({good.rating.toFixed(1)})</span>
                </div>
              )}
              
              <div className="product-pricing">
                <span className="current-price">${good.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsGrid;