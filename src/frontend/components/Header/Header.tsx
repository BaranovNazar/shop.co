import React, { useState } from 'react';
import './Header.css';
import user from '../../../assets/images/user.svg';
import { api } from '../../../api/api';
import type { Good } from '../../../types/types';

const Header: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchResults, setSearchResults] = useState<Good[]>([]);
  const [showResults, setShowResults] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  // Основная функция поиска
  const performSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    setLoading(true);
    console.log('Searching for:', query);
    
    const result = await api.searchGoods(query);
    console.log('Search result:', result);
    
    // ВРЕМЕННО: показываем демо-товары если API не работает
    if (result.success && result.data && result.data.length > 0) {
      setSearchResults(result.data);
      setShowResults(true);
    } else {
      console.log('Search error or no results, showing demo data');
      
      // Демо-товары для тестирования
      const demoResults = [
        { goodId: 1, goodName: "Gradient Graphic T-shirt", price: 145, photo: null, rating: 4.5 },
        { goodId: 2, goodName: "Checkered Shirt", price: 180, photo: null, rating: 4.2 },
        { goodId: 3, goodName: "Skinny Fit Jeans", price: 240, photo: null, rating: 4.7 },
        { goodId: 4, goodName: "Black Striped T-shirt", price: 120, photo: null, rating: 4.3 },
        { goodId: 5, goodName: "Polo with Tipping Details", price: 180, photo: null, rating: 4.6 },
      ].filter(good => 
        good.goodName.toLowerCase().includes(query.toLowerCase())
      );
      
      setSearchResults(demoResults);
      setShowResults(true);
    }
    
    setLoading(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    // Дебаунс поиск
    clearTimeout((window as any).searchTimeout);
    (window as any).searchTimeout = setTimeout(() => {
      performSearch(value);
    }, 500);
  };

  const handleProductClick = (goodId: number) => {
    setShowResults(false);
    setSearchQuery('');
    window.location.href = `/product/${goodId}`;
  };

  const handleInputFocus = () => {
    if (searchResults.length > 0 || searchQuery.trim()) {
      setShowResults(true);
    }
  };

  const handleInputBlur = () => {
    setTimeout(() => setShowResults(false), 200);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(searchQuery);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <a href="/">SHOP.CO</a>
        </div>

        <nav className="navigation">
          <a href="/" className="nav-link">Shop</a>
          <a href="/casual" className="nav-link">On Sale</a>
          <a href="/casual" className="nav-link">Brands</a>
          <a href="/cart" className="nav-link">Cart</a>
        </nav>

        <div className="header-actions">
          {/* Поиск */}
          <div className="search-wrapper">
            <form onSubmit={handleSearchSubmit} className="search-form">
              <div className="search-input-container">
                <input
                  type="text"
                  placeholder="Search for products..."
                  className="search-input"
                  value={searchQuery}
                  onChange={handleInputChange}
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                />
                <button type="submit" className="search-button">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.3-4.3"></path>
                  </svg>
                </button>
              </div>
            </form>

            {/* Результаты поиска */}
            {showResults && (
              <div className="search-results">
                {loading ? (
                  <div className="search-loading">Searching...</div>
                ) : searchResults.length > 0 ? (
                  <div className="results-list">
                    {searchResults.slice(0, 6).map((good) => (
                      <div
                        key={good.goodId}
                        className="result-item"
                        onClick={() => handleProductClick(good.goodId)}
                      >
                        <div className="result-image">
                          {good.photo ? (
                            <img src={good.photo} alt={good.goodName} />
                          ) : (
                            <div className="image-placeholder">🛍️</div>
                          )}
                        </div>
                        <div className="result-details">
                          <div className="result-name">{good.goodName}</div>
                          <div className="result-price">${good.price}</div>
                        </div>
                      </div>
                    ))}
                    {searchResults.length > 6 && (
                      <div className="more-results">
                        +{searchResults.length - 6} more products
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="no-results">No products found</div>
                )}
              </div>
            )}
          </div>

          {/* Иконка пользователя */}
          <div className="user-icon">
            <a href="/login">
              <img src={user} alt="User account" className="user-image" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;