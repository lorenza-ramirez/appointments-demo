import React from 'react';
import { useFilters } from '../contexts/FiltersContext';
import Icon from './Icon';
import Button from './Button';
import DateTimeRangeFilter from './DateTimeRangeFilter';
import '../styles/FilterDetailView.css';

const FilterDetailView = ({ category, onBack }) => {
  const { clearFilter } = useFilters();

  const handleClear = () => {
    clearFilter(category.id);
  };

  // Render specific filter content based on category
  const renderFilterContent = () => {
    switch (category.id) {
      case 'dateTimeRange':
        return <DateTimeRangeFilter />;
      
      // Placeholder for other filters
      default:
        return (
          <div className="filter-placeholder">
            <p>Filter controls for "{category.label}" will be implemented here.</p>
          </div>
        );
    }
  };

  return (
    <div className="filter-detail-view">
      {/* Filter Title - Hidden for dateTimeRange */}
      {category.id !== 'dateTimeRange' && (
        <div className="filter-detail-title">
          <h3>{category.label}</h3>
        </div>
      )}

      {/* Filter Content */}
      <div className="filter-detail-content">
        {renderFilterContent()}
      </div>

      {/* Footer Actions - Hidden for dateTimeRange */}
      {category.id !== 'dateTimeRange' && (
        <div className="filter-detail-footer">
          <Button
            variant="secondary"
            onClick={handleClear}
            className="filter-clear-button"
          >
            Clear
          </Button>
        </div>
      )}
    </div>
  );
};

export default FilterDetailView;
