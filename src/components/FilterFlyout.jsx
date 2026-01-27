import React, { useState, useEffect, useRef } from 'react';
import { useFilters } from '../contexts/FiltersContext';
import Icon from './Icon';
import IconButton from './IconButton';
import FilterCategoryList from './FilterCategoryList';
import FilterDetailView from './FilterDetailView';
import '../styles/FilterFlyout.css';

const FilterFlyout = () => {
  const { isFlyoutOpen, closeFlyout } = useFilters();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const flyoutRef = useRef(null);
  
  // Position below the single filter header bar (101px)
  const topPosition = '101px';

  // Handle click outside
  useEffect(() => {
    if (!isFlyoutOpen) return;

    const handleClickOutside = (e) => {
      if (flyoutRef.current && !flyoutRef.current.contains(e.target)) {
        closeFlyout();
      }
    };

    // Small delay to avoid closing immediately when opening
    const timer = setTimeout(() => {
      document.addEventListener('mousedown', handleClickOutside);
    }, 100);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isFlyoutOpen, closeFlyout]);

  // Handle ESC key
  useEffect(() => {
    if (!isFlyoutOpen) return;

    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        if (selectedCategory) {
          // If in detail view, go back to list
          setSelectedCategory(null);
        } else {
          // Otherwise close flyout
          closeFlyout();
        }
      }
    };

    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isFlyoutOpen, selectedCategory, closeFlyout]);

  // Reset state when flyout closes
  useEffect(() => {
    if (!isFlyoutOpen) {
      setSelectedCategory(null);
      setSearchQuery('');
    }
  }, [isFlyoutOpen]);

  if (!isFlyoutOpen) return null;

  const handleBackToList = () => {
    setSelectedCategory(null);
  };

  return (
    <div className="filter-flyout-overlay">
      <div className="filter-flyout" ref={flyoutRef} style={{ top: topPosition }}>
        {/* Search and back navigation always visible */}
        <div className="filter-flyout-header">
          <div className="filter-search-container">
            <div className="filter-search-input-wrapper">
              <Icon name="search" className="filter-search-icon" />
              <input
                type="text"
                className="filter-search-input"
                placeholder="Search by Name, DOB, or Phone"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <IconButton
                  iconName="close"
                  onClick={() => setSearchQuery('')}
                  variant="transparent"
                  className="filter-search-clear"
                />
              )}
            </div>
          </div>
          
          {selectedCategory && (
            <button className="filter-back-button" onClick={handleBackToList}>
              <Icon name="chevron_left" />
              <span>All Filters</span>
            </button>
          )}
        </div>

        {/* Content area */}
        <div className="filter-flyout-content">
          {selectedCategory ? (
            <FilterDetailView 
              category={selectedCategory} 
              onBack={handleBackToList}
              searchQuery={searchQuery}
            />
          ) : (
            <FilterCategoryList 
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onCategorySelect={setSelectedCategory}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterFlyout;
