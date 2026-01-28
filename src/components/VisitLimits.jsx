import React, { useState } from 'react';
import IconButton from './IconButton';
import Button from './Button';
import Icon from './Icon';
import Divider from './Divider';
import '../styles/VisitLimits.css';

/**
 * FieldRow component for Visit Limits
 */
const FieldRow = ({ label, value }) => {
  return (
    <div className="visit-limits-field-row">
      <div className="field-label">{label}</div>
      <div className="field-value">{value}</div>
    </div>
  );
};

/**
 * Alert Card component
 */
const AlertCard = ({ message }) => {
  return (
    <div className="alert-card">
      <div className="alert-card-content">
        <div className="alert-icon">
          <Icon name="warning_amber" size={20} />
        </div>
        <p className="alert-message">{message}</p>
      </div>
    </div>
  );
};

/**
 * VisitLimits component - Displays visit limits and alerts
 */
const VisitLimits = ({ visitLimitsData }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [calculatedExpanded, setCalculatedExpanded] = useState(true);
  const [alertsExpanded, setAlertsExpanded] = useState(true);

  // Default data if not provided
  const data = visitLimitsData || {
    totalAnnual: '50 visits',
    startDate: '01/01/2026',
    byEligibility: 'N/A',
    type: 'Plan Coverage and General Benefits',
    calculated: {
      billed: '0 visits',
      manuallyReduced: '0 visits',
      reserved: '0 visits',
      scheduled: '0 visits'
    },
    alerts: [
      'Total Visits has been overridden to 1000 (vs. not specified in Eligibility).',
      'More Appointments are scheduled than remain in the Annual Limit.',
      'Urgent: Patient has no remaining Annual Visits.'
    ]
  };

  const currentUsed = 18;
  const totalLimit = 50;
  const alertCount = data.alerts ? data.alerts.length : 0;

  const handleEdit = () => {
    console.log('Edit visit limits');
  };

  return (
    <div className="visit-limits-section">
      <div className="visit-limits-header">
        <div className="visit-limits-title-container">
          <IconButton
            iconName="keyboard_arrow_down"
            variant="transparent"
            onClick={() => setIsExpanded(!isExpanded)}
            className={`expand-icon ${!isExpanded ? 'collapsed' : ''}`}
          />
          <h3 className="visit-limits-title">Visit Limits ({currentUsed}/{totalLimit})</h3>
        </div>
        <div className="visit-limits-actions">
          {alertCount > 0 && (
            <div className="alerts-badge-danger">
              <Icon name="notification_important" size={16} />
              <span className="badge-text">{alertCount} alerts</span>
            </div>
          )}
          <Button 
            variant="secondary" 
            size="small"
            iconName="more_vert"
            iconPosition="left"
            onClick={handleEdit}
          >
            Edit
          </Button>
        </div>
      </div>

      {isExpanded && (
        <div className="visit-limits-content">
          <div className="visit-limits-card">
            {/* Main Visit Limits Info */}
            <div className="visit-limits-details-grid">
              <div className="visit-limits-column">
                <FieldRow label="Total Annual" value={data.totalAnnual} />
                <FieldRow label="Start Date" value={data.startDate} />
              </div>
              <div className="visit-limits-column">
                <FieldRow label="By Eligibility" value={data.byEligibility} />
                <FieldRow label="Type" value={data.type} />
              </div>
            </div>

            {/* Divider */}
            <Divider orientation="horizontal" className="visit-limits-divider" />

            {/* Calculated by Athelas Section */}
            <div className="calculated-section">
              <div className="calculated-header">
                <div className="calculated-title-container">
                  <IconButton
                    iconName="keyboard_arrow_down"
                    variant="transparent"
                    onClick={() => setCalculatedExpanded(!calculatedExpanded)}
                    className={`expand-icon ${!calculatedExpanded ? 'collapsed' : ''}`}
                  />
                  <h4 className="calculated-title">Calculated by Athelas ({currentUsed})</h4>
                </div>
                <IconButton
                  iconName="more_vert"
                  variant="secondary"
                  onClick={handleEdit}
                  tooltip="Edit"
                />
              </div>

              {calculatedExpanded && (
                <div className="calculated-details-grid">
                  <div className="visit-limits-column">
                    <FieldRow label="Billed" value={data.calculated.billed} />
                    <FieldRow label="Man. Reduced" value={data.calculated.manuallyReduced} />
                  </div>
                  <div className="visit-limits-column">
                    <FieldRow label="Reserved" value={data.calculated.reserved} />
                    <FieldRow label="Scheduled" value={data.calculated.scheduled} />
                  </div>
                </div>
              )}
            </div>

            {/* Divider */}
            <Divider orientation="horizontal" className="visit-limits-divider" />

            {/* Alerts Section */}
            <div className="alerts-section">
              <div className="alerts-header">
                <IconButton
                  iconName="keyboard_arrow_down"
                  variant="transparent"
                  onClick={() => setAlertsExpanded(!alertsExpanded)}
                  className={`expand-icon ${!alertsExpanded ? 'collapsed' : ''}`}
                />
                <h4 className="alerts-title">Alerts ({alertCount})</h4>
              </div>

              {alertsExpanded && (
                <div className="alerts-list">
                  {data.alerts.map((alert, index) => (
                    <AlertCard key={index} message={alert} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VisitLimits;
