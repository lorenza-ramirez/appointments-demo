import React from 'react';
import { useFilters } from '../contexts/FiltersContext';
import Button from './Button';
import FilterChip from './FilterChip';
import Divider from './Divider';
import '../styles/FilterHeader.css';

const FILTER_LABELS = {
  unmappedPayer: 'Unmapped Payer',
  patient: 'Patient',
  provider: 'Provider',
  facility: 'Facility',
  insurancePrimary: 'Insurance (Primary)',
  insuranceSecondary: 'Insurance (Secondary)',
  insuranceTertiary: 'Insurance (Tertiary)',
  missingInsurance: 'Missing Insurance',
  dateTimeRange: 'Date and Time',
  eligibilityStatus: 'Eligibility Status',
  missedCollectionsOnly: 'Missed Collections Only',
  eligibilityCoverage: 'Eligibility Coverage',
  eligibilitySource: 'Eligibility Source',
  lastClaimDenied: 'Last Claim Denied',
  appointmentId: 'Appointment ID',
  remitInaccurate: 'Remit Inaccurate',
  appointmentType: 'Appointment Type',
  appointmentStatus: 'Appointment Status',
};

const FilterHeader = () => {
  const { toggleFlyout, isFlyoutOpen, clearAllFilters, hasActiveFilters, filters, clearFilter } = useFilters();
  const filtersApplied = hasActiveFilters();

  const getAppliedFilters = () => {
    return Object.entries(filters)
      .filter(([_, value]) => value !== null)
      .map(([key, value]) => ({
        key,
        label: FILTER_LABELS[key] || key,
        value
      }));
  };

  const formatFilterValue = (filter) => {
    if (filter.key === 'dateTimeRange' && filter.value) {
      const date = new Date(filter.value.start);
      // Format as "Jan 27, 2026" or "Today" if it's today
      const today = new Date();
      const isToday = date.toDateString() === today.toDateString();
      if (isToday) {
        return 'Today';
      }
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
    return '';
  };

  const handleSaveView = () => {
    const appliedFilters = getAppliedFilters();
    // TODO: Implement save view flow
    console.log('Save View clicked with filters:', appliedFilters);
  };

  const appliedFilters = getAppliedFilters();

  return (
    <div className="filter-header">
      <div className="filter-header-bar">
        {/* LEFT SIDE: Filter button + inline filter chips */}
        <div className="filter-header-left">
          <Button 
            variant="secondary"
            iconName="filter_list"
            onClick={toggleFlyout}
            className={isFlyoutOpen ? 'button-selected' : ''}
          >
            Filter
          </Button>
          
          {/* Filter chips appear inline when filters are applied */}
          {filtersApplied && (
            <div className="filter-chips-container">
              {appliedFilters.map(filter => (
                <FilterChip
                  key={filter.key}
                  label={filter.label}
                  operator="is"
                  value={formatFilterValue(filter)}
                  onRemove={() => clearFilter(filter.key)}
                />
              ))}
            </div>
          )}
        </div>
        
        {/* RIGHT SIDE: Display button, and when filters applied: divider + Clear + Save View */}
        <div className="filter-header-right">
          <Button 
            variant="secondary"
            iconName="tune"
          >
            Display
          </Button>
          
          {filtersApplied && (
            <>
              <Divider orientation="vertical" />
              
              <button 
                className="filter-text-button"
                onClick={clearAllFilters}
              >
                Clear
              </button>
              
              <Button 
                variant="secondary"
                onClick={handleSaveView}
              >
                Save View
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterHeader;
