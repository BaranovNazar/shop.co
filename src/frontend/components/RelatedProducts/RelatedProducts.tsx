import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './RelatedProducts.css';
import { api } from '../../../api/api';
import type { Good } from '../../../types/types';
// Импортируем картинки как fallback
import poloContrast from '../../../assets/images/ymal1.png';
import gradientTshirt from '../../../assets/images/ymal2.png';
import poloTipping from '../../../assets/images/ymal3.png';
import blackStriped from '../../../assets/images/ymal4.png';

interface RelatedProductsProps {
  productId: string | undefined;
}

const RelatedProducts: React.FC<RelatedProductsProps> = ({ productId }) => {
  const [relatedProducts, setRelatedProducts] = useState<Good[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadRelatedProducts();
  }, [productId]);

  const loadRelatedProducts = async () => {
    setLoading(true);
    // Временно используем поиск по категории "tshirts" для похожих товаров
    const result = await api.searchGoods('shirt');
    
    if (result.success && result.data) {
      setRelatedProducts(result.data.slice(0, 4)); // Берем первые 4 товара
    } else {
      // Fallback данные
      setRelatedProducts([
        { goodId: 1, goodName: "Polo with Contrast Trims", price: 212, photo: null, rating: 4.0 },
        { goodId: 2, goodName: "Gradient Graphic T-shirt", price: 155, photo: null, rating: 3.6 },
        { goodId: 3, goodName: "Polo with Tipping Details", price: 180, photo: null, rating: 4.6 },
        { goodId: 4, goodName: "Black Striped T-shirt", price: 120, photo: null, rating: 4.0 }
      ]);
    }
    setLoading(false);
  };

  const handleProductClick = (goodId: number) => {
    navigate(`/product/${goodId}`);
  };

  const getFallbackImage = (goodId: number) => {
    const images: { [key: number]: string } = {
      1: poloContrast,
      2: gradientTshirt,
      3: poloTipping,
      4: blackStriped,
    };
    return images[goodId] || gradientTshirt;
  };

  const renderStars = (rating: number) => {
    const fullStars = Math.round(rating);
    return '★'.repeat(fullStars) + '☆'.repeat(5 - fullStars);
  };

  if (loading) return <div className="loading">Loading related products...</div>;

  return (
    <section className="related-products">
      <div className="related-container">
        <h2 className="section-title">YOU MIGHT ALSO LIKE</h2>
        
        <div className="products-grid">
          {relatedProducts.map((product) => (
            <div 
              key={product.goodId} 
              className="product-card"
              onClick={() => handleProductClick(product.goodId)}
            >
              <div className="product-image">
                <img 
                  src={product.photo || getFallbackImage(product.goodId)} 
                  alt={product.goodName}
                  className="product-img"
                />
                {/* Можно добавить бейдж скидки когда будут данные */}
                {/* <div className="discount-badge">30% OFF</div> */}
              </div>
              
              <div className="product-info">
                <h3 className="product-name">{product.goodName}</h3>
                
                <div className="product-rating">
                  <span className="stars">{renderStars(product.rating)}</span>
                  <span className="rating-value">{product.rating.toFixed(1)}/5</span>
                </div>
                
                <div className="product-pricing">
                  <span className="current-price">${product.price}</span>
                  {/* Можно добавить старую цену когда будут данные */}
                  {/* <span className="original-price">$252</span> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedProducts;