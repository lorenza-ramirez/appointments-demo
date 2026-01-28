import React from 'react';
import Icon from './Icon';
import IconButton from './IconButton';
import Button from './Button';
import Divider from './Divider';
import '../styles/PropertiesPanel.css';

/**
 * PropertyField - A field with label and value
 */
const PropertyField = ({ label, value, isLink = false }) => {
  return (
    <div className="property-field">
      <div className="property-label">{label}</div>
      <div className={`property-value ${isLink ? 'link' : ''}`}>
        {value}
      </div>
    </div>
  );
};

/**
 * Chip component for tags
 */
const Chip = ({ label, onRemove }) => {
  return (
    <div className="chip">
      <span className="chip-label">{label}</span>
      {onRemove && (
        <button className="chip-remove" onClick={onRemove} aria-label="Remove tag">
          <Icon name="close" size={16} />
        </button>
      )}
    </div>
  );
};

/**
 * StatusChip component for charges/balance
 */
const StatusChip = ({ icon, label }) => {
  return (
    <div className="status-chip">
      <Icon name={icon} size={16} />
      <span className="status-chip-label">{label}</span>
    </div>
  );
};

/**
 * PropertiesPanel component - Right sidebar with appointment properties
 */
const PropertiesPanel = ({ appointment }) => {
  // Mock data - would be replaced with real appointment data
  const data = {
    charges: 'Copay $20.00',
    balance: 'Copay $20.00',
    alerts: 'Last Claim Denied',
    tags: ['Active Payment Plan', 'Label', 'Label'],
    patientName: 'Savannah Whatley, 33',
    dateOfBirth: '06/23/1992',
    gender: 'Female',
    phone: '(630) 454-0333',
    address: '2 Technology Dr, Wesborough, MA...',
    email: 'name@email.com',
    patientId: '34543245',
    primaryLanguage: 'English',
    autoSendText: true,
    paymentPlan: true,
    inCollections: false
  };

  const handleManageTags = () => {
    console.log('Manage tags');
  };

  const handleAddTag = () => {
    console.log('Add tag');
  };

  const handleRemoveTag = (tag) => {
    console.log('Remove tag:', tag);
  };

  return (
    <div className="properties-panel-content-wrapper">
      {/* Charges Section */}
      <div className="property-section">
        <div className="property-section-label">Charges</div>
        <div className="property-chips">
          <StatusChip icon="monetization_on" label={data.charges} />
        </div>
      </div>

      {/* Balance Section */}
      <div className="property-section">
        <div className="property-section-label">Balance</div>
        <div className="property-chips">
          <StatusChip icon="monetization_on" label={data.balance} />
        </div>
      </div>

      {/* Alerts Section */}
      <div className="property-section">
        <div className="property-section-label">Alerts</div>
        <div className="property-chips">
          <div className="alert-badge">
            <Icon name="notification_important" size={16} />
            <span className="alert-badge-label">{data.alerts}</span>
          </div>
        </div>
      </div>

      {/* Tags Section */}
      <div className="property-section tags-section">
        <div className="property-section-label">Tags</div>
        <div className="tags-container">
          {data.tags.map((tag, index) => (
            <Chip
              key={index}
              label={tag}
              onRemove={() => handleRemoveTag(tag)}
            />
          ))}
          <IconButton
            iconName="add"
            variant="secondary"
            onClick={handleAddTag}
            className="add-tag-button"
          />
          <Button
            variant="tertiary"
            size="small"
            onClick={handleManageTags}
            className="manage-tags-button"
          >
            Manage Tags
          </Button>
        </div>
      </div>

      {/* Divider */}
      <Divider orientation="horizontal" className="properties-divider" />

      {/* Patient Information */}
      <PropertyField label="Patient Name" value={data.patientName} isLink={true} />
      <PropertyField label="Date of Birth" value={data.dateOfBirth} />
      <PropertyField label="Gender" value={data.gender} />
      <PropertyField label="Phone" value={data.phone} />
      <PropertyField label="Address" value={data.address} />
      <PropertyField label="Email" value={data.email} />
      <PropertyField label="Patient ID" value={data.patientId} />
      <PropertyField label="Primary Language" value={data.primaryLanguage} />

      {/* Divider */}
      <Divider orientation="horizontal" className="properties-divider" />

      {/* Status Fields with Icons */}
      <div className="property-field">
        <div className="property-label">Auto Send Text</div>
        <div className="property-value status-value">
          <Icon 
            name={data.autoSendText ? 'check_circle' : 'close'} 
            size={18} 
            className={data.autoSendText ? 'status-active' : 'status-inactive'}
          />
          <span>{data.autoSendText ? 'Active' : 'Inactive'}</span>
        </div>
      </div>

      <div className="property-field">
        <div className="property-label">Payment Plan</div>
        <div className="property-value status-value">
          <Icon 
            name={data.paymentPlan ? 'check_circle' : 'close'} 
            size={18} 
            className={data.paymentPlan ? 'status-active' : 'status-inactive'}
          />
          <span>{data.paymentPlan ? 'Active' : 'Inactive'}</span>
        </div>
      </div>

      <div className="property-field">
        <div className="property-label">In collections</div>
        <div className="property-value status-value">
          <Icon 
            name={data.inCollections ? 'check_circle' : 'close'} 
            size={18} 
            className={data.inCollections ? 'status-active' : 'status-inactive'}
          />
          <span>{data.inCollections ? 'Active' : 'Inactive'}</span>
        </div>
      </div>
    </div>
  );
};

export default PropertiesPanel;
