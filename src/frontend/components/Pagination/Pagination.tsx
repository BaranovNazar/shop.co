import React from 'react';
import './Pagination.css';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ 
  currentPage, 
  totalPages, 
  onPageChange 
}) => {
  if (totalPages <= 1) return null;

  const pages = [];
  const maxVisiblePages = 5;

  // Вычисляем диапазон отображаемых страниц
  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

  // Корректируем startPage, если endPage достиг максимума
  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  // Кнопка "Назад"
  if (currentPage > 1) {
    pages.push(
      <button
        key="prev"
        className="pagination-btn"
        onClick={() => onPageChange(currentPage - 1)}
      >
        ‹
      </button>
    );
  }

  // Первая страница
  if (startPage > 1) {
    pages.push(
      <button
        key={1}
        className="pagination-btn"
        onClick={() => onPageChange(1)}
      >
        1
      </button>
    );
    if (startPage > 2) {
      pages.push(<span key="ellipsis1" className="pagination-ellipsis">...</span>);
    }
  }

  // Основные страницы
  for (let i = startPage; i <= endPage; i++) {
    pages.push(
      <button
        key={i}
        className={`pagination-btn ${currentPage === i ? 'active' : ''}`}
        onClick={() => onPageChange(i)}
      >
        {i}
      </button>
    );
  }

  // Последняя страница
  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      pages.push(<span key="ellipsis2" className="pagination-ellipsis">...</span>);
    }
    pages.push(
      <button
        key={totalPages}
        className="pagination-btn"
        onClick={() => onPageChange(totalPages)}
      >
        {totalPages}
      </button>
    );
  }

  // Кнопка "Вперед"
  if (currentPage < totalPages) {
    pages.push(
      <button
        key="next"
        className="pagination-btn"
        onClick={() => onPageChange(currentPage + 1)}
      >
        ›
      </button>
    );
  }

  return (
    <div className="pagination">
      {pages}
    </div>
  );
};

export default Pagination;