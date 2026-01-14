import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header/Header';
import BreadcrumbsCasual from '../components/Breadcrumbs/BreadcrumbsCasual';
import Filters from '../components/Filters/Filters';
import ProductsGrid from '../components/ProductsGrid/ProductsGrid';
import Pagination from '../components/Pagination/Pagination';
import Footer from '../components/Footer/Footer';
import { api } from '../../api/api';
import type { Good, FilterState } from '../../types/types';
import '../App.css';

const CasualPage = () => {
  const navigate = useNavigate();
  const [goods, setGoods] = useState<Good[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    priceRange: { min: 0, max: 1000 },
    colors: [],
    sizes: [],
    dressStyles: [],
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Загрузка товаров при монтировании и изменении фильтров
  useEffect(() => {
    loadGoods();
  }, [filters, currentPage]);

  const loadGoods = async () => {
    try {
      setLoading(true);
      
      const filterParams = {
        category: filters.categories.length > 0 ? filters.categories[0] : undefined,
        startPrice: filters.priceRange.min,
        endPrice: filters.priceRange.max,
        color: filters.colors.length > 0 ? filters.colors[0] : undefined,
        size: filters.sizes.length > 0 ? filters.sizes[0] : undefined,
        dressStyle: filters.dressStyles.length > 0 ? filters.dressStyles[0] : undefined,
        sex: filters.sex,
      };

      const response = await api.filterGoods(filterParams);
      
      if (response.success && response.data) {
        setGoods(response.data);
      } else {
        console.warn('Failed to load goods:', response.error);
        setGoods([]);
      }
    } catch (error) {
      console.error('Error loading goods:', error);
      setGoods([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleProductClick = (goodId: number) => {
    // Навигация на страницу товара
    navigate(`/product/${goodId}`);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      <Header />
      <div className="page-container">
        <BreadcrumbsCasual />
        <div className="catalog-layout">
          <aside className="filters-sidebar">
            <Filters 
              onFiltersChange={handleFiltersChange}
              loading={loading}
            />
          </aside>
          <main className="products-main">
            <ProductsGrid 
              goods={goods}
              loading={loading}
              onProductClick={handleProductClick}
              title="Casual Clothes"
              showRating={true}
              emptyMessage="No products found matching your criteria"
            />
            {goods.length > 0 && (
              <Pagination 
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CasualPage;