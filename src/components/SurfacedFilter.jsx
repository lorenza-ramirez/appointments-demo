import React from 'react';
import { useFilters } from '../contexts/FiltersContext';
import Icon from './Icon';
import '../styles/SurfacedFilter.css';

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

const SurfacedFilter = () => {
  const { filters, clearFilter } = useFilters();

  const getActiveFilters = () => {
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
      const start = new Date(filter.value.start);
      const end = new Date(filter.value.end);
      return `${start.toLocaleDateString()} - ${end.toLocaleDateString()}`;
    }
    return '';
  };

  const activeFilters = getActiveFilters();

  if (activeFilters.length === 0) {
    return null;
  }

  return (
    <div className="surfaced-filter">
      <div className="surfaced-filter-chips">
        {activeFilters.map(filter => (
          <div key={filter.key} className="surfaced-filter-chip">
            <span className="surfaced-filter-chip-label">
              {filter.label}
              {formatFilterValue(filter) && `: ${formatFilterValue(filter)}`}
            </span>
            <button 
              className="surfaced-filter-chip-remove"
              onClick={() => clearFilter(filter.key)}
              aria-label={`Remove ${filter.label} filter`}
            >
              <Icon name="close" size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SurfacedFilter;
