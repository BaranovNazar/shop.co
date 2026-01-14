import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './ProductDetail.css';
import { api } from '../../../api/api';
import type { GoodDetails, GoodInformation, Good } from '../../../types/types';
import mainImage from '../../../assets/images/main.png';

interface ProductData {
  basicInfo: Good | null;
  details: GoodDetails | null;
  additionalInfo: GoodInformation | null;
}

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [productData, setProductData] = useState<ProductData>({
    basicInfo: null,
    details: null,
    additionalInfo: null
  });
  const [selectedColor, setSelectedColor] = useState('black');
  const [selectedSize, setSelectedSize] = useState('Medium');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (id) {
      loadProductData();
    }
  }, [id]);

  const loadProductData = async () => {
    try {
      setLoading(true);
      setError(null);
      setImageError(false);

      console.log('Loading product data for ID:', id);

      // Загружаем все данные параллельно
      const [searchResult, infoResult, detailsResult] = await Promise.all([
        api.searchGoods(''),
        api.getGoodInformation(Number(id)),
        api.getGoodDetails(Number(id))
      ]);

      console.log('API responses:', { 
        searchResult, 
        infoResult, 
        detailsResult,
        searchData: searchResult.data,
        infoData: infoResult.data,
        detailsData: detailsResult.data
      });

      const basicInfo = searchResult.success && searchResult.data 
        ? searchResult.data.find(good => good.goodId === Number(id)) || null
        : null;

      setProductData({
        basicInfo,
        details: infoResult.success ? infoResult.data : null,
        additionalInfo: detailsResult.success ? detailsResult.data : null
      });

      console.log('Final product data:', {
        basicInfo,
        details: infoResult.data,
        photosFromDetails: infoResult.data?.photos,
        photoFromBasic: basicInfo?.photo
      });

      if (!basicInfo && !infoResult.success) {
        setError('Product not found');
      }

    } catch (err) {
      console.error('Product loading error:', err);
      setError('Error loading product data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (!user) {
      alert('Please login to add items to cart');
      window.location.href = '/login';
      return;
    }

    if (!productData.basicInfo) {
      alert('Product information not available');
      return;
    }

    const result = await api.addToCart(
      Number(id),
      user.user_id,
      1,
      productData.basicInfo.price
    );

    if (result.success) {
      alert('Product added to cart!');
    } else {
      alert('Failed to add product to cart');
    }
  };

  // Fallback данные
  const getFallbackData = () => ({
    name: `Product #${id}`,
    price: 199,
    description: "Premium quality graphic t-shirt perfect for any occasion. Crafted from soft and breathable fabric for superior comfort.",
    rating: 4.5,
    materials: "100% Cotton",
    seasons: "All Season",
    photos: [mainImage]
  });

  const fallbackData = getFallbackData();

  // Получаем фото из разных источников
  const getDisplayPhotos = () => {
  console.log('=== PHOTO DEBUG ===');
  console.log('1. Details photos:', productData.details?.photos);
  console.log('2. Basic info photo:', productData.basicInfo?.photo);
  
  // 1. Попробуем из details (getGoodInformation) - исправляем обработку
  if (productData.details?.photos && productData.details.photos.length > 0) {
    // Если photos - это массив объектов, извлекаем URL
    const photoUrls = productData.details.photos.map(photo => 
      typeof photo === 'string' ? photo : photo.photo
    );
    console.log('✅ USING photos from details (processed):', photoUrls);
    return photoUrls;
  }
  
  // 2. Попробуем из basicInfo (searchGoods)
  if (productData.basicInfo?.photo) {
    console.log('✅ USING photo from basicInfo:', productData.basicInfo.photo);
    return [productData.basicInfo.photo];
  }
  
  // 3. Используем fallback
  console.log('❌ USING fallback photos');
  return fallbackData.photos;
};

  // Получаем данные для отображения
  const displayData = {
    name: productData.basicInfo?.goodName || fallbackData.name,
    price: productData.basicInfo?.price || fallbackData.price,
    description: productData.details?.description || fallbackData.description,
    rating: productData.details?.rating || fallbackData.rating,
    materials: productData.additionalInfo?.materials || fallbackData.materials,
    seasons: productData.additionalInfo?.seasons || fallbackData.seasons,
    photos: getDisplayPhotos(),
  };

  // Рассчитываем цены для отображения
  const calculatePricing = (price: number) => {
    const originalPrice = Math.round(price * 1.3);
    const discountPercent = Math.round(((originalPrice - price) / originalPrice) * 100);
    return { originalPrice, discountPercent };
  };

  const { originalPrice, discountPercent } = calculatePricing(displayData.price);

  if (loading) {
    return (
      <section className="product-detail">
        <div className="product-container">
          <div className="loading-message">Loading product...</div>
        </div>
      </section>
    );
  }

  if (error && !productData.basicInfo) {
    return (
      <section className="product-detail">
        <div className="product-container">
          <div className="error-message">
            <h2>Product Not Found</h2>
            <p>{error}</p>
            <button onClick={loadProductData} className="retry-btn">
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="product-detail">
      <div className="product-container">
        <div className="product-gallery">
          <div className="main-image">
            <img 
              src={imageError ? mainImage : displayData.photos[0]}
              alt={displayData.name}
              className="product-img"
              onError={() => {
                console.log('Image failed to load, URL:', displayData.photos[0]);
                setImageError(true);
              }}
              onLoad={() => console.log('Image loaded successfully:', displayData.photos[0])}
            />
            {imageError && (
              <div className="image-fallback-notice">
                Using fallback image
              </div>
            )}
          </div>
        </div>
        
        <div className="product-info">
          <h1 className="product-title">{displayData.name}</h1>
          
          <div className="product-pricing">
            <span className="current-price">${displayData.price}</span>
            {originalPrice > displayData.price && (
              <>
                <span className="original-price">${originalPrice}</span>
                <span className="discount">-{discountPercent}%</span>
              </>
            )}
          </div>
          
          <div className="product-rating">
            <span className="stars">
              {'★'.repeat(Math.round(displayData.rating))}
              {'☆'.repeat(5 - Math.round(displayData.rating))}
            </span>
            <span className="rating-text">({displayData.rating.toFixed(1)}/5)</span>
          </div>
          
          <p className="product-description">
            {displayData.description}
          </p>

          <div className="product-specs">
            <p><strong>Materials:</strong> {displayData.materials}</p>
            <p><strong>Seasons:</strong> {displayData.seasons}</p>
          </div>
          
          <div className="product-options">
            <div className="option-group">
              <h3 className="option-title">Select Colors</h3>
              <div className="color-options">
                {['black', 'white', 'gray'].map(color => (
                  <button 
                    key={color}
                    className={`color-option ${color} ${selectedColor === color ? 'active' : ''}`}
                    onClick={() => setSelectedColor(color)}
                    title={color.charAt(0).toUpperCase() + color.slice(1)}
                  />
                ))}
              </div>
            </div>
            
            <div className="option-group">
              <h3 className="option-title">Choose Size</h3>
              <div className="size-options">
                {['Small', 'Medium', 'Large', 'X-Large'].map(size => (
                  <button 
                    key={size}
                    className={`size-option ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="action-buttons">
              <button 
                className="add-to-cart-btn" 
                onClick={handleAddToCart}
                disabled={!productData.basicInfo}
              >
                Add to Cart - ${displayData.price}
              </button>
              <button 
                className="buy-now-btn"
                disabled={!productData.basicInfo}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;