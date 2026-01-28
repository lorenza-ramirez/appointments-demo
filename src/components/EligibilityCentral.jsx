import React, { useState } from 'react';
import IconButton from './IconButton';
import Badge from './Badge';
import Icon from './Icon';
import Divider from './Divider';
import '../styles/EligibilityCentral.css';

/**
 * EligibilityCentral - Displays eligibility verification information
 */
const EligibilityCentral = ({ eligibilityData }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  // Default data if not provided
  const data = eligibilityData || {
    status: 'inconclusive',
    priority: 'primary',
    payerName: 'Palm Center CG Center for Women',
    lastRun: '12/19/2025',
    remainingVisits: '123',
    clearingHouse: 'Waystar',
    ranBy: 'Aryan',
    policyNumber: '7EY1KU5UU23',
    relationship: 'SELF',
    provider: 'Jessica Mckinnon',
    companyType: 'Commercial',
    serviceType: 'Professional (Physician) Visit - Office',
    groupNumber: 'None'
  };

  const handleEdit = () => {
    console.log('Edit eligibility');
  };

  const handleReRun = () => {
    console.log('Re-run eligibility check');
  };

  const handleDetails = () => {
    console.log('View eligibility details');
  };

  return (
    <div className="eligibility-central-section">
      <div className="eligibility-header">
        <div className="eligibility-title-container">
          <IconButton
            iconName="keyboard_arrow_down"
            variant="transparent"
            onClick={() => setIsExpanded(!isExpanded)}
            className={`expand-icon ${!isExpanded ? 'collapsed' : ''}`}
          />
          <h3 className="eligibility-title">Eligibility Central</h3>
        </div>
      </div>

      {isExpanded && (
        <div className="eligibility-content">
          <div className="eligibility-card">
            {/* Header with Badges and Actions */}
            <div className="eligibility-card-header">
              <div className="eligibility-badges">
                <div className="primary-badge">
                  <span className="badge-text">Primary</span>
                </div>
                <div className="inconclusive-badge">
                  <Icon name="warning_amber" size={16} />
                  <span className="badge-text">Inconclusive</span>
                </div>
              </div>
              <div className="eligibility-actions">
                <IconButton
                  iconName="more_vert"
                  variant="secondary"
                  onClick={handleEdit}
                  tooltip="Edit"
                />
                <IconButton
                  iconName="restart_alt"
                  variant="secondary"
                  onClick={handleReRun}
                  tooltip="Re-Run"
                />
                <IconButton
                  iconName="close"
                  variant="secondary"
                  onClick={handleDetails}
                  tooltip="Details"
                />
              </div>
            </div>

            {/* Eligibility Details Grid */}
            <div className="eligibility-details-grid">
              <div className="eligibility-column">
                <div className="eligibility-field-row">
                  <div className="field-label">Payer Name</div>
                  <div className="field-value">{data.payerName}</div>
                </div>
                <div className="eligibility-field-row">
                  <div className="field-label">Last Run</div>
                  <div className="field-value">{data.lastRun}</div>
                </div>
                <div className="eligibility-field-row">
                  <div className="field-label">Remaining Visits</div>
                  <div className="field-value">{data.remainingVisits}</div>
                </div>
              </div>
              <div className="eligibility-column">
                <div className="eligibility-field-row">
                  <div className="field-label">Clearing House</div>
                  <div className="field-value">{data.clearingHouse}</div>
                </div>
                <div className="eligibility-field-row">
                  <div className="field-label">Ran By</div>
                  <div className="field-value">{data.ranBy}</div>
                </div>
              </div>
            </div>

            {/* Divider */}
            <Divider orientation="horizontal" className="eligibility-divider" />

            {/* Policy Information Grid */}
            <div className="eligibility-details-grid">
              <div className="eligibility-column">
                <div className="eligibility-field-row">
                  <div className="field-label">Policy Number</div>
                  <div className="field-value">{data.policyNumber}</div>
                </div>
                <div className="eligibility-field-row">
                  <div className="field-label">Relationship</div>
                  <div className="field-value">{data.relationship}</div>
                </div>
                <div className="eligibility-field-row">
                  <div className="field-label">Provider</div>
                  <div className="field-value">{data.provider}</div>
                </div>
              </div>
              <div className="eligibility-column">
                <div className="eligibility-field-row">
                  <div className="field-label">Company Type</div>
                  <div className="field-value">{data.companyType}</div>
                </div>
                <div className="eligibility-field-row">
                  <div className="field-label">Service Type</div>
                  <div className="field-value">{data.serviceType}</div>
                </div>
                <div className="eligibility-field-row">
                  <div className="field-label">Group Number</div>
                  <div className="field-value">{data.groupNumber}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EligibilityCentral;
