import React from 'react';
import '../styles/PatientHoverCard.css';

const PatientHoverCard = ({ patient }) => {
  if (!patient) return null;

  return (
    <div className="patient-hover-card">
      <div className="patient-hover-header">
        <div className="patient-hover-title-content">
          <div className="patient-hover-label">Patient</div>
          <div className="patient-hover-name">
            {patient.name || 'Unknown'}{patient.age ? `, ${patient.age}` : ''}
          </div>
        </div>
        <button className="patient-hover-icon-btn" aria-label="Open patient details">
          <span className="material-symbols-outlined">open_in_new</span>
        </button>
      </div>

      <div className="patient-hover-content">
        <div className="patient-hover-fields">
          <div className="patient-hover-field-row">
            <div className="patient-hover-field-label">Date of Birth</div>
            <div className="patient-hover-field-value">{patient.dateOfBirth || '--'}</div>
          </div>

          <div className="patient-hover-field-row">
            <div className="patient-hover-field-label">Gender</div>
            <div className="patient-hover-field-value">{patient.gender || '--'}</div>
          </div>

          <div className="patient-hover-field-row">
            <div className="patient-hover-field-label">Phone</div>
            <div className="patient-hover-field-value">{patient.phone || '--'}</div>
          </div>

          <div className="patient-hover-field-row">
            <div className="patient-hover-field-label">Primary Language</div>
            <div className="patient-hover-field-value">{patient.primaryLanguage || '--'}</div>
          </div>

          <div className="patient-hover-divider"></div>

          <div className="patient-hover-field-column">
            <div className="patient-hover-field-label">Address</div>
            <div className="patient-hover-field-value">{patient.address || '--'}</div>
          </div>

          <div className="patient-hover-field-column">
            <div className="patient-hover-field-label">Email</div>
            <div className="patient-hover-field-value">{patient.email || '--'}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientHoverCard;
