import React, { memo, useState, useEffect } from 'react';
import useDebounce from '../hooks/useDebounce';
import './Filters.css';

const Filters = memo(({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  sortOrder,
  setSortOrder,
  categories,
  clearFilters
}) => {
  const [localSearch, setLocalSearch] = useState(searchTerm);
  const debouncedSearch = useDebounce(localSearch, 500);
  
  // Update parent search term when debounced value changes
  useEffect(() => {
    setSearchTerm(debouncedSearch);
  }, [debouncedSearch, setSearchTerm]);
  
  const handleSearchChange = (e) => {
    setLocalSearch(e.target.value);
  };
  
  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };
  
  const handleSortChange = (e) => {
    setSortOrder(e.target.value);
  };
  
  const handleClearFilters = () => {
    setLocalSearch('');
    clearFilters();
  };
  
  return (
    <div className="filters">
      <div className="filter-group">
        <label htmlFor="search">Search Products</label>
        <input
          type="text"
          id="search"
          placeholder="Search by product name..."
          value={localSearch}
          onChange={handleSearchChange}
          className="search-input"
          aria-label="Search products"
        />
      </div>
      
      <div className="filter-group">
        <label htmlFor="category">Filter by Category</label>
        <select
          id="category"
          value={selectedCategory}
          onChange={handleCategoryChange}
          className="filter-select"
          aria-label="Filter by category"
        >
          {categories.map(category => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>
      </div>
      
      <div className="filter-group">
        <label htmlFor="sort">Sort by Price</label>
        <select
          id="sort"
          value={sortOrder}
          onChange={handleSortChange}
          className="filter-select"
          aria-label="Sort by price"
        >
          <option value="">Default</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </div>
      
      <div className="filter-group">
        <label>&nbsp;</label>
        <button
          onClick={handleClearFilters}
          className="clear-filters-btn"
          aria-label="Clear all filters"
        >
          Clear Filters
        </button>
      </div>
      
      <div className="active-filters">
        {localSearch && (
          <span className="active-filter">
            Search: "{localSearch}"
            <button onClick={() => setLocalSearch('')}>×</button>
          </span>
        )}
        {selectedCategory !== 'all' && (
          <span className="active-filter">
            Category: {selectedCategory}
            <button onClick={() => setSelectedCategory('all')}>×</button>
          </span>
        )}
        {sortOrder && (
          <span className="active-filter">
            Sort: {sortOrder === 'low-high' ? 'Low to High' : 'High to Low'}
            <button onClick={() => setSortOrder('')}>×</button>
          </span>
        )}
      </div>
    </div>
  );
});

Filters.displayName = 'Filters';

export default Filters;