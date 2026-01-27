import React from 'react';
import { useFilters } from '../contexts/FiltersContext';
import Icon from './Icon';
import Button from './Button';
import '../styles/FilterCategoryList.css';

const FILTER_CATEGORIES = [
  { id: 'unmappedPayer', label: 'Unmapped Payer' },
  { id: 'patient', label: 'Patient' },
  { id: 'provider', label: 'Provider' },
  { id: 'facility', label: 'Facility' },
  { id: 'insurancePrimary', label: 'Insurance (Primary)' },
  { id: 'insuranceSecondary', label: 'Insurance (Secondary)' },
  { id: 'insuranceTertiary', label: 'Insurance (Tertiary)' },
  { id: 'missingInsurance', label: 'Missing Insurance' },
  { id: 'dateTimeRange', label: 'Date and Time' },
  { id: 'eligibilityStatus', label: 'Eligibility Status' },
  { id: 'missedCollectionsOnly', label: 'Missed Collections Only' },
  { id: 'eligibilityCoverage', label: 'Eligibility Coverage' },
  { id: 'eligibilitySource', label: 'Eligibility Source' },
  { id: 'lastClaimDenied', label: 'Last Claim Denied due to Auth' },
  { id: 'appointmentId', label: 'Appointment ID' },
  { id: 'remitInaccurate', label: 'Remit Inaccurate' },
  { id: 'appointmentType', label: 'Appointment Type' },
  { id: 'appointmentStatus', label: 'Appointment Status' },
];

const FilterCategoryList = ({ searchQuery, onSearchChange, onCategorySelect }) => {
  const { isFilterActive, clearAllFilters, hasActiveFilters } = useFilters();

  // Filter categories based on search query
  const filteredCategories = FILTER_CATEGORIES.filter(category =>
    category.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="filter-category-list">
      {/* Clear All Button */}
      {hasActiveFilters() && (
        <div className="filter-clear-all-container">
          <Button
            variant="secondary"
            onClick={clearAllFilters}
            className="filter-clear-all-button"
          >
            Clear All
          </Button>
        </div>
      )}

      {/* Category List */}
      <div className="filter-category-items">
        {filteredCategories.length > 0 ? (
          filteredCategories.map(category => (
            <div
              key={category.id}
              className={`filter-category-item ${isFilterActive(category.id) ? 'active' : ''}`}
              onClick={() => onCategorySelect(category)}
            >
              <span className="filter-category-label">{category.label}</span>
              <div className="filter-category-right">
                {isFilterActive(category.id) && (
                  <div className="filter-active-indicator" />
                )}
                <Icon name="chevron_right" className="filter-category-chevron" />
              </div>
            </div>
          ))
        ) : (
          <div className="filter-no-results">
            <p>No filters match your search</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterCategoryList;
