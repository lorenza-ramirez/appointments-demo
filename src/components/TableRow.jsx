import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Checkbox from './Checkbox';
import Badge from './Badge';
import InsuranceBadge from './InsuranceBadge';
import IconButton from './IconButton';
import Button from './Button';
import PatientHoverCard from './PatientHoverCard';
import AlertsHoverCard from './AlertsHoverCard';
import ChargesHoverCard from './ChargesHoverCard';
import '../styles/TableRow.css';


/**
 * Formats combined date and time for "All Appointments" view
 * Example: 01/13/2026 at 8:30 AM
 */
const formatCombinedDateTime = (appointment = {}) => {
  if (!appointment.date || !appointment.time) return '--';
  
  // Parse date (YYYY-MM-DD)
  const dateParts = appointment.date.split('-');
  const month = dateParts[1];
  const day = dateParts[2];
  const year = dateParts[0];
  
  // Format as MM/DD/YYYY at h:mm AM/PM
  return `${month}/${day}/${year} at ${appointment.time}`;
};

/**
 * Derives row-notes state from appointment data
 */
const getRowNotesState = (appointment = {}) => {
  let messageStatus = 'none';

  if (appointment.hasMessage) {
    if (appointment.messageFailed) messageStatus = 'failed';
    else if (appointment.messageReceived) messageStatus = 'received';
    else if (appointment.messageSent) messageStatus = 'sent';
  }

  let notesStatus = 'none';

  if (appointment.notesCount > 0) {
    notesStatus = appointment.unreadNotesCount > 0 ? 'pending' : 'read';
  }

  return { messageStatus, notesStatus };
};

const TableRow = ({ appointment = {}, showCombinedDateTime = false }) => {
  const [isSelected, setIsSelected] = useState(false);
  const navigate = useNavigate();
  const { messageStatus, notesStatus } = getRowNotesState(appointment);

  const charges = Array.isArray(appointment.charges) ? appointment.charges : [];
  const tags = Array.isArray(appointment.tags) ? appointment.tags : [];
  
  // Adjust first column width based on content type
  const firstColumnWidth = showCombinedDateTime ? 200 : 85;

  /**
   * Checks if the click target is an interactive element that should prevent row navigation
   * Interactive elements: checkboxes, buttons, links, badges, icons, hover cards
   */
  const isInteractiveElement = (target) => {
    // Check if target or any parent up to row-content is interactive
    let element = target;
    while (element && !element.classList?.contains('row-content')) {
      // Check for interactive elements and their wrappers
      if (
        element.tagName === 'A' ||
        element.tagName === 'BUTTON' ||
        element.tagName === 'INPUT' ||
        element.classList?.contains('row-checkbox') ||
        element.classList?.contains('row-notes') ||
        element.classList?.contains('patient-link') ||
        element.classList?.contains('patient-hover-card') ||
        element.classList?.contains('alerts-hover-card') ||
        element.classList?.contains('charges-hover-card') ||
        element.classList?.contains('badge') ||
        element.classList?.contains('icon-button') ||
        element.closest('.row-checkbox') ||
        element.closest('.row-notes') ||
        element.closest('.patient-hover-card') ||
        element.closest('.alerts-hover-card') ||
        element.closest('.charges-hover-card') ||
        element.closest('.badge') ||
        element.closest('.icon-button')
      ) {
        return true;
      }
      element = element.parentElement;
    }
    return false;
  };

  /**
   * Handle row click - navigate to appointment details unless clicking interactive element
   * Passes full appointment data through router state
   */
  const handleRowClick = (e) => {
    if (isInteractiveElement(e.target)) {
      return; // Don't navigate if clicking interactive elements
    }
    navigate(`/appointments/${appointment.id}`, { 
      state: { appointment } 
    });
  };

  /**
   * Handle keyboard navigation - Enter or Space to open appointment details
   * Passes full appointment data through router state
   */
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      if (!isInteractiveElement(e.target)) {
        e.preventDefault(); // Prevent space from scrolling
        navigate(`/appointments/${appointment.id}`, { 
          state: { appointment } 
        });
      }
    }
  };

  /**
   * Handle patient link click - prevent default and use router navigation
   * Passes full appointment data through router state
   */
  const handlePatientLinkClick = (e) => {
    e.preventDefault();
    navigate(`/appointments/${appointment.id}`, { 
      state: { appointment } 
    });
  };

  return (
    <div 
      className={`table-row ${isSelected ? 'row-selected' : ''}`}
      onClick={handleRowClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${appointment.patient || 'appointment'}`}
      style={{ cursor: 'pointer' }}
    >
      <div className="row-content">
        <div className="left-actions">
          <div className="row-checkbox">
            <Checkbox checked={isSelected} onChange={() => setIsSelected(!isSelected)} />
          </div>

          <div className="row-notes">
            {messageStatus === 'none' && (
              <IconButton variant="transparent" iconName="mobile_off" tooltip="No Messages" />
            )}

            {messageStatus !== 'none' && (
              <div className="note-icon-wrapper">
                <IconButton
                  variant="transparent"
                  iconName={
                    messageStatus === 'sent'
                      ? 'send_to_mobile'
                      : messageStatus === 'received'
                      ? 'security_update_good'
                      : 'security_update_warning'
                  }
                  tooltip={`Message ${messageStatus}`}
                />
                <div className={`notification-badge ${messageStatus}`} />
              </div>
            )}

            {notesStatus === 'none' && (
              <IconButton variant="transparent" iconName="chat_bubble" tooltip="No Notes" />
            )}

            {notesStatus !== 'none' && (
              <div className="note-icon-wrapper">
                <IconButton
                  variant="transparent"
                  iconName="chat_add_on"
                  tooltip={
                    notesStatus === 'pending'
                      ? `${appointment.unreadNotesCount || 0} Unread Notes`
                      : 'Notes Available'
                  }
                />
                {notesStatus === 'pending' && <div className="notification-badge unread" />}
              </div>
            )}
          </div>
        </div>

        <div className="row-cell" style={{ width: firstColumnWidth }}>
          {showCombinedDateTime ? formatCombinedDateTime(appointment) : (appointment.time || '--')}
        </div>

        <div className="row-cell" style={{ width: 130 }}>
          <div className="patient-link-wrapper">
            <a 
              href="#" 
              className="patient-link"
              onClick={handlePatientLinkClick}
            >
              {appointment.patient || 'Unknown'}
            </a>
            <PatientHoverCard patient={appointment.patientDetails} />
          </div>
        </div>

        <div className="row-cell" style={{ width: 112 }}>
          {appointment.alerts > 0 ? (
            <div className="alerts-badge-wrapper">
              <Badge variant="alert" iconName="notification_important">
                {appointment.alerts} Alerts
              </Badge>
              <AlertsHoverCard alerts={appointment.alertDetails} />
            </div>
          ) : (
            <span className="no-alerts-text">No Alerts</span>
          )}
        </div>

        <div className="row-cell" style={{ width: 318 }}>
          {appointment.insurances && appointment.insurances.length > 0 && (
            <div className="insurance-badges-container">
              {[...appointment.insurances].reverse().map((ins, index) => (
                <InsuranceBadge
                  key={`${ins.name}-${index}`}
                  insurance={ins.name}
                  status={ins.status}
                  priority={ins.priority}
                />
              ))}
            </div>
          )}
        </div>

        <div className="row-cell charges-cell" style={{ width: 460 }}>
          <ChargesHoverCard chargesDetails={appointment.chargesDetails}>
            {charges.map((charge, i) => (
              <Badge key={`${charge}-${i}`} variant="charge" iconName="monetization_on">
                {charge}
              </Badge>
            ))}
            {appointment.balance && (
              <Badge variant="charge" iconName="monetization_on">
                {appointment.balance}
              </Badge>
            )}
          </ChargesHoverCard>
        </div>

        <div className="row-cell" style={{ width: 323 }}>
          {tags.map((tag, i) => (
            <Badge key={`${tag}-${i}`} variant="chip">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TableRow;
