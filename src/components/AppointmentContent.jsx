import React, { useState } from 'react';
import IconButton from './IconButton';
import Button from './Button';
import Badge from './Badge';
import Icon from './Icon';
import Divider from './Divider';
import EligibilityCentral from './EligibilityCentral';
import VisitLimits from './VisitLimits';
import '../styles/AppointmentContent.css';

/**
 * FieldRow - Displays a label-value pair in horizontal layout
 */
const FieldRow = ({ label, value, badge = null }) => {
  return (
    <div className="field-row">
      <div className="field-label">{label}</div>
      <div className="field-value">
        {badge ? badge : value}
      </div>
    </div>
  );
};

/**
 * CollapsibleSection - Collapsible section with title and content
 */
const CollapsibleSection = ({ title, children, defaultExpanded = true, onEdit }) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className="collapsible-section">
      <div className="section-header">
        <div className="section-title-container">
          <IconButton
            iconName="keyboard_arrow_down"
            variant="transparent"
            onClick={() => setIsExpanded(!isExpanded)}
            className={`expand-icon ${!isExpanded ? 'collapsed' : ''}`}
          />
          <h3 className="section-title">{title}</h3>
        </div>
        {onEdit && (
          <div className="section-actions">
            <Button 
              variant="secondary" 
              size="small"
              iconName="more_vert"
              iconPosition="left"
              onClick={onEdit}
            >
              Edit
            </Button>
          </div>
        )}
      </div>
      {isExpanded && (
        <div className="section-content">
          {children}
        </div>
      )}
    </div>
  );
};

/**
 * AppointmentContent - Main appointment details content component
 */
const AppointmentContent = ({ appointmentId, appointment }) => {
  // Use real appointment data if available, otherwise use mock data
  const appointmentData = appointment ? {
    id: appointment.id || appointmentId,
    // Combine date and time
    dateTime: appointment.date && appointment.time 
      ? `${new Date(appointment.date).toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' })} at ${appointment.time}`
      : '01/13/2026 at 8:00 AM',
    facility: 'Palm Center CG Center for Women',
    ehr: 'E-Clinical Works',
    status: 'Confirmed',
    effectiveDate: '11/25/2025',
    expirationDate: '11/25/2026',
    provider: appointment.patient || 'Unknown Provider',
    reason: 'Wcs/Awc',
    type: 'WC/As',
    slidingStatus: 'Active',
    slideBucket: '1',
    // Get insurance names from appointment data
    primaryInsurance: appointment.insurances?.[0]?.name || 'Not specified',
    secondaryInsurance: appointment.insurances?.[1]?.name || 'Not specified'
  } : {
    // Fallback mock data
    id: appointmentId || '4018419',
    dateTime: '01/13/2026 at 8:00 AM',
    facility: 'Palm Center CG Center for Women',
    ehr: 'E-Clinical Works',
    status: 'Confirmed',
    effectiveDate: '11/25/2025',
    expirationDate: '11/25/2026',
    provider: 'Jessica Mckinnon',
    reason: 'Wcs/Awc',
    type: 'WC/As',
    slidingStatus: 'Active',
    slideBucket: '1',
    primaryInsurance: 'Arizona',
    secondaryInsurance: 'Self-Pay (No Insurance)'
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(`App #${appointmentData.id}`);
    // In real app, show a toast notification
    console.log('Copied to clipboard');
  };

  const handleEdit = () => {
    console.log('Edit appointment');
  };

  return (
    <div className="appointment-content-wrapper">
      {/* Title Section */}
      <div className="appointment-title-section">
        <div className="appointment-title">
          <h2 className="appointment-id">App #{appointmentData.id}</h2>
          <button 
            className="copy-button-icon"
            onClick={handleCopy}
            title="Copy to clipboard"
            aria-label="Copy appointment ID"
          >
            <svg 
              className="copy-icon-svg" 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none"
            >
              <path 
                d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" 
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Appointment Information Section */}
      <div className="appointment-info-section">
        <CollapsibleSection 
          title="Appointment" 
          defaultExpanded={true}
          onEdit={handleEdit}
        >
          <div className="appointment-details-card">
            <div className="details-grid">
              {/* Column 1 */}
              <div className="details-column">
                <FieldRow label="Date and Time" value={appointmentData.dateTime} />
                <FieldRow label="Facility" value={appointmentData.facility} />
                <FieldRow label="EHR" value={appointmentData.ehr} />
                <FieldRow 
                  label="Status" 
                  badge={
                    <div className="status-badge">
                      <Icon name="check_circle" size={18} />
                      <span className="status-text success">{appointmentData.status}</span>
                    </div>
                  }
                />
                <FieldRow label="Effective Date" value={appointmentData.effectiveDate} />
                <FieldRow label="Expiration Date" value={appointmentData.expirationDate} />
              </div>

              {/* Column 2 */}
              <div className="details-column">
                <FieldRow label="Provider" value={appointmentData.provider} />
                <FieldRow label="Reason" value={appointmentData.reason} />
                <FieldRow label="Type" value={appointmentData.type} />
                <FieldRow 
                  label="Sliding Status" 
                  badge={
                    <div className="status-badge">
                      <Icon name="check_circle" size={18} />
                      <span className="status-text success">{appointmentData.slidingStatus}</span>
                    </div>
                  }
                />
                <FieldRow label="Slide Bucket" value={appointmentData.slideBucket} />
              </div>
            </div>

            {/* Insurance Section */}
            <Divider orientation="horizontal" className="insurance-divider" />
            <div className="insurance-grid">
              <div className="details-column">
                <FieldRow label="Primary Ins." value={appointmentData.primaryInsurance} />
              </div>
              <div className="details-column">
                <FieldRow label="Secondary Ins." value={appointmentData.secondaryInsurance} />
              </div>
            </div>
          </div>
        </CollapsibleSection>

        {/* Eligibility Central Section */}
        <EligibilityCentral />

        {/* Visit Limits Section */}
        <VisitLimits />
      </div>
    </div>
  );
};

export default AppointmentContent;
