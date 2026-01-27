import React, { createContext, useContext, useState } from 'react';

const FiltersContext = createContext();

export const useFilters = () => {
  const context = useContext(FiltersContext);
  if (!context) {
    throw new Error('useFilters must be used within a FiltersProvider');
  }
  return context;
};

export const FiltersProvider = ({ children }) => {
  const [filters, setFilters] = useState({
    unmappedPayer: null,
    patient: null,
    provider: null,
    facility: null,
    insurancePrimary: null,
    insuranceSecondary: null,
    insuranceTertiary: null,
    missingInsurance: null,
    startDate: null,
    endDate: null,
    eligibilityStatus: null,
    missedCollectionsOnly: null,
    eligibilityCoverage: null,
    eligibilitySource: null,
    lastClaimDenied: null,
    appointmentId: null,
    remitInaccurate: null,
    appointmentType: null,
    appointmentStatus: null,
    dateTimeRange: null, // { start: Date, end: Date }
  });

  const [isFlyoutOpen, setIsFlyoutOpen] = useState(false);
  const [activeView, setActiveView] = useState('today'); // 'all' or 'today'

  const updateFilter = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilter = (key) => {
    setFilters(prev => ({
      ...prev,
      [key]: null
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      unmappedPayer: null,
      patient: null,
      provider: null,
      facility: null,
      insurancePrimary: null,
      insuranceSecondary: null,
      insuranceTertiary: null,
      missingInsurance: null,
      startDate: null,
      endDate: null,
      eligibilityStatus: null,
      missedCollectionsOnly: null,
      eligibilityCoverage: null,
      eligibilitySource: null,
      lastClaimDenied: null,
      appointmentId: null,
      remitInaccurate: null,
      appointmentType: null,
      appointmentStatus: null,
      dateTimeRange: null,
    });
  };

  const hasActiveFilters = () => {
    return Object.values(filters).some(value => value !== null);
  };

  const getActiveFilterCount = () => {
    return Object.values(filters).filter(value => value !== null).length;
  };

  const isFilterActive = (key) => {
    return filters[key] !== null;
  };

  const toggleFlyout = () => {
    setIsFlyoutOpen(prev => !prev);
  };

  const openFlyout = () => {
    setIsFlyoutOpen(true);
  };

  const closeFlyout = () => {
    setIsFlyoutOpen(false);
  };

  const value = {
    filters,
    updateFilter,
    clearFilter,
    clearAllFilters,
    hasActiveFilters,
    getActiveFilterCount,
    isFilterActive,
    isFlyoutOpen,
    toggleFlyout,
    openFlyout,
    closeFlyout,
    activeView,
    setActiveView,
  };

  return (
    <FiltersContext.Provider value={value}>
      {children}
    </FiltersContext.Provider>
  );
};
