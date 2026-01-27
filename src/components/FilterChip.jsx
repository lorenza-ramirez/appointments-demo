import React from 'react';
import Icon from './Icon';
import '../styles/FilterChip.css';

/**
 * FilterChip - Individual filter chip with label, operator, value, and remove button
 * Used in the filter bar to show applied filters inline
 */
const FilterChip = ({ label, operator, value, onRemove }) => {
  return (
    <div className="filter-chip">
      <span className="filter-chip-label">{label}</span>
      {operator && <span className="filter-chip-operator">{operator}</span>}
      {value && <span className="filter-chip-value">{value}</span>}
      <button 
        className="filter-chip-remove"
        onClick={onRemove}
        aria-label={`Remove ${label} filter`}
      >
        <Icon name="close" size={16} />
      </button>
    </div>
  );
};

export default FilterChip;
