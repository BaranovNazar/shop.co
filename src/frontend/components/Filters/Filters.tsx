import React, { useState, useEffect } from 'react';
import { api } from '../../../api/api';
import './Filters.css';
import type { FilterState, AvailableFilters, FiltersProps } from '../../../types/types';

// Статические данные для фильтров
const STATIC_FILTERS: AvailableFilters = {
  categories: ['T-shirts', 'Shorts', 'Shirts', 'Hoodie', 'Jeans'],
  colors: ['black', 'white', 'red', 'blue', 'green', 'yellow', 'orange', 'purple', 'pink', 'dark-blue'],
  sizes: ['XX-Small', 'X-Small', 'Small', 'Medium', 'Large', 'X-Large', 'XX-Large', '3X-Large', '4X-Large'],
  dressStyles: ['Casual', 'Formal', 'Party', 'Gym'],
  sex: ['Men', 'Women'],
  priceRange: {
    min: 0,
    max: 1000
  }
};

const Filters: React.FC<FiltersProps> = ({ 
  onFiltersChange, 
  loading = false 
}) => {
  // Исправлен initialState - priceRange как объект
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    priceRange: { min: 0, max: 500 }, // Теперь объект
    colors: [],
    sizes: [],
    dressStyles: [],
  });

  const [availableFilters, setAvailableFilters] = useState<AvailableFilters>(STATIC_FILTERS);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState(false);

  useEffect(() => {
    loadAvailableFilters();
  }, []);

  useEffect(() => {
    if (onFiltersChange) {
      onFiltersChange(filters);
    }
  }, [filters, onFiltersChange]);

  const loadAvailableFilters = async () => {
    try {
      setIsLoading(true);
      setApiError(false);
      const response = await api.getAvailableFilters();
      
      if (response.success && response.data) {
        setAvailableFilters(response.data);
        setFilters(prev => ({
          ...prev,
          priceRange: {
            min: response.data!.priceRange.min,
            max: response.data!.priceRange.max
          }
        }));
      } else {
        console.warn('API returned error, using static filters');
        setApiError(true);
        setAvailableFilters(STATIC_FILTERS);
      }
    } catch (error) {
      console.error('Error loading filters, using static data:', error);
      setApiError(true);
      setAvailableFilters(STATIC_FILTERS);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCategoryChange = (category: string) => {
    setFilters(prev => {
      const newCategories = prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category];
      
      return { 
        ...prev, 
        categories: newCategories 
      };
    });
  };

  const handlePriceMinChange = (value: number) => {
    setFilters(prev => ({
      ...prev,
      priceRange: { 
        ...prev.priceRange, 
        min: Math.min(value, prev.priceRange.max) 
      }
    }));
  };

  const handlePriceMaxChange = (value: number) => {
    setFilters(prev => ({
      ...prev,
      priceRange: { 
        ...prev.priceRange, 
        max: Math.max(value, prev.priceRange.min) 
      }
    }));
  };

  const handleColorChange = (color: string) => {
    setFilters(prev => {
      const newColors = prev.colors.includes(color)
        ? prev.colors.filter(c => c !== color)
        : [...prev.colors, color];
      
      return { 
        ...prev, 
        colors: newColors 
      };
    });
  };

  const handleSizeChange = (size: string) => {
    setFilters(prev => {
      const newSizes = prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size];
      
      return { 
        ...prev, 
        sizes: newSizes 
      };
    });
  };

  const handleDressStyleChange = (style: string) => {
    setFilters(prev => {
      const newDressStyles = prev.dressStyles.includes(style)
        ? prev.dressStyles.filter(s => s !== style)
        : [...prev.dressStyles, style];
      
      return { 
        ...prev, 
        dressStyles: newDressStyles 
      };
    });
  };

  const handleSexChange = (sex: string) => {
    setFilters(prev => ({
      ...prev,
      sex: prev.sex === sex ? undefined : sex
    }));
  };

  const clearFilters = () => {
    const clearedFilters: FilterState = {
      categories: [],
      priceRange: {
        min: availableFilters.priceRange.min,
        max: availableFilters.priceRange.max
      },
      colors: [],
      sizes: [],
      dressStyles: [],
      sex: undefined,
    };
    setFilters(clearedFilters);
  };

  if (isLoading) {
    return (
      <div className="filters">
        <div className="filters-loading">Loading filters...</div>
      </div>
    );
  }

  return (
    <div className="filters">
      <div className="filters-header">
        <h3 className="filters-title">Filters</h3>
        <button className="clear-filters" onClick={clearFilters}>
          Clear All
        </button>
      </div>

      {apiError && (
        <div className="filters-warning">
          Using demo filters (API unavailable)
        </div>
      )}

      {/* Sex Filter */}
      <div className="filter-group">
        <h4 className="filter-subtitle">For</h4>
        <div className="filter-options">
    {availableFilters.sex?.map(sex => (
      <label key={sex} className="filter-option">
        <input 
          type="radio" 
          name="sex"
          checked={filters.sex === sex}
          onChange={() => handleSexChange(sex)}
        />
        <span className="checkmark"></span>
        {sex}
      </label>
    ))}
  </div>
</div>

      {/* Categories */}
      <div className="filter-group">
        <h4 className="filter-subtitle">Categories</h4>
        <div className="filter-options">
          {availableFilters.categories.map(category => (
            <label key={category} className="filter-option">
              <input 
                type="checkbox" 
                checked={filters.categories.includes(category)}
                onChange={() => handleCategoryChange(category)}
              />
              <span className="checkmark"></span>
              {category}
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="filter-group">
        <h4 className="filter-subtitle">Price</h4>
        <div className="price-range">
          <div className="price-inputs">
            <input 
              type="number"
              className="price-input"
              value={filters.priceRange.min}
              onChange={(e) => handlePriceMinChange(Number(e.target.value))}
              min={availableFilters.priceRange.min}
              max={availableFilters.priceRange.max}
            />
            <span>-</span>
            <input 
              type="number"
              className="price-input"
              value={filters.priceRange.max}
              onChange={(e) => handlePriceMaxChange(Number(e.target.value))}
              min={availableFilters.priceRange.min}
              max={availableFilters.priceRange.max}
            />
          </div>
          <div className="price-sliders">
            <input 
              type="range" 
              className="price-slider"
              min={availableFilters.priceRange.min}
              max={availableFilters.priceRange.max}
              value={filters.priceRange.min}
              onChange={(e) => handlePriceMinChange(Number(e.target.value))}
            />
            <input 
              type="range" 
              className="price-slider"
              min={availableFilters.priceRange.min}
              max={availableFilters.priceRange.max}
              value={filters.priceRange.max}
              onChange={(e) => handlePriceMaxChange(Number(e.target.value))}
            />
          </div>
        </div>
      </div>

      {/* Colors */}
      <div className="filter-group">
        <h4 className="filter-subtitle">Colors</h4>
        <div className="color-filters">
          {availableFilters.colors.map(color => (
            <button 
              key={color}
              className={`color-filter ${color.toLowerCase()} ${filters.colors.includes(color) ? 'active' : ''}`}
              onClick={() => handleColorChange(color)}
              title={color}
            />
          ))}
        </div>
      </div>

      {/* Size */}
      <div className="filter-group">
        <h4 className="filter-subtitle">Size</h4>
        <div className="size-filters">
          {availableFilters.sizes.map(size => (
            <label key={size} className="size-option-filter">
              <input 
                type="checkbox" 
                checked={filters.sizes.includes(size)}
                onChange={() => handleSizeChange(size)}
              />
              <span className="size-checkmark"></span>
              {size}
            </label>
          ))}
        </div>
      </div>

      {/* Dress Style */}
      <div className="filter-group">
        <h4 className="filter-subtitle">Dress Style</h4>
        <div className="filter-options">
          {availableFilters.dressStyles.map(style => (
            <label key={style} className="filter-option">
              <input 
                type="checkbox" 
                checked={filters.dressStyles.includes(style)}
                onChange={() => handleDressStyleChange(style)}
              />
              <span className="checkmark"></span>
              {style}
            </label>
          ))}
        </div>
      </div>

      {loading && (
        <div className="filters-loading">
          Applying filters...
        </div>
      )}
    </div>
  );
};

export default Filters;