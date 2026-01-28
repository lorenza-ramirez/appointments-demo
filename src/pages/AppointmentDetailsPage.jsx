import React, { useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import IconButton from '../components/IconButton';
import Button from '../components/Button';
import Divider from '../components/Divider';
import AppointmentContent from '../components/AppointmentContent';
import PropertiesPanel from '../components/PropertiesPanel';
import '../styles/AppointmentDetailsPage.css';

/**
 * AppointmentDetailsPage - Displays details for a specific appointment
 * Implements the Figma design with:
 * 1. Navigation Bar (breadcrumbs + controls)
 * 2. Controls Panel (left sidebar)
 * 3. Appointments Detail container (with properties panel)
 * 4. Copilot Bar (right sidebar)
 */
export default function AppointmentDetailsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { appointmentId } = useParams();
  
  // Get appointment data from router state (passed from TableRow click)
  const appointment = location.state?.appointment;
  const [leftPanelCollapsed, setLeftPanelCollapsed] = useState(true);
  const [rightPropertiesPanelCollapsed, setRightPropertiesPanelCollapsed] = useState(false);
  const [copilotPanelCollapsed, setCopilotPanelCollapsed] = useState(true);

  // Mock data for pagination - in real app, this would come from state/props
  const currentIndex = 1;
  const totalCount = 30;

  const handlePreviousAppointment = () => {
    // In real app, navigate to previous appointment
    console.log('Navigate to previous appointment');
  };

  const handleNextAppointment = () => {
    // In real app, navigate to next appointment
    console.log('Navigate to next appointment');
  };

  return (
    <div className="appointment-details-page">
      <div className="appointment-details-container">
        {/* 1. Navigation Header */}
        <div className="navigation-header">
          <div className="nav-actions">
            <div className="breadcrumbs">
              <button 
                className="breadcrumb-link"
                onClick={() => navigate('/')}
              >
                Appointments
              </button>
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-current">Detail</span>
            </div>

            <div className="page-controls">
              <div className="page-counter">
                <span className="current-page">{currentIndex}</span>
                <span className="page-separator">/</span>
                <span className="total-pages">{totalCount}</span>
              </div>
              <div className="nav-buttons">
                <IconButton 
                  iconName="keyboard_arrow_down" 
                  variant="transparent"
                  onClick={handlePreviousAppointment}
                  tooltip="Previous Appt."
                  className="rotate-180"
                />
                <IconButton 
                  iconName="keyboard_arrow_down" 
                  variant="transparent"
                  onClick={handleNextAppointment}
                  tooltip="Next Appt."
                />
              </div>
            </div>

            <Divider orientation="vertical" />
          </div>

          <div className="header-actions">
            <Button variant="secondary" size="small">
              Run Eligibility
            </Button>
            <Button 
              variant="primary" 
              size="small"
              iconName="chevron_right"
              iconPosition="right"
            >
              Charge
            </Button>
          </div>
        </div>

        {/* Content Area */}
        <div className="content-area">
          {/* 2. Controls Panel (Left Sidebar) */}
          <div className={`controls-panel ${leftPanelCollapsed ? 'collapsed' : ''}`}>
            <div className="controls-panel-header">
              <IconButton 
                iconName="more_vert"
                variant="transparent"
                onClick={() => setLeftPanelCollapsed(!leftPanelCollapsed)}
                tooltip="Toggle Controls"
              />
            </div>
            {!leftPanelCollapsed && (
              <div className="controls-panel-content">
                {/* Controls content would go here */}
              </div>
            )}
          </div>

          {/* 3. Appointments Detail Container */}
          <div className="appointment-detail-main">
            <div className="appointment-information">
              <div className="appointment-info-header">
                <h2 className="appointment-info-title">Appointment Detail</h2>
                <div className="appointment-info-actions">
                  <Button variant="secondary" size="small">
                    Charge Explanation
                  </Button>
                </div>
              </div>
              <div className="appointment-content">
                <AppointmentContent 
                  appointmentId={appointmentId} 
                  appointment={appointment}
                />
              </div>
            </div>

            {/* 3.1. Properties Panel (Right side of main content) */}
            {!rightPropertiesPanelCollapsed && (
              <div className="properties-panel">
                <div className="properties-header">
                  <h3 className="properties-title">Properties</h3>
                  <IconButton 
                    iconName="close"
                    variant="secondary"
                    onClick={() => setRightPropertiesPanelCollapsed(true)}
                    tooltip="Collapse"
                  />
                </div>
                <div className="properties-content">
                  <PropertiesPanel appointment={appointment} />
                </div>
              </div>
            )}
          </div>

          {/* 4. Copilot Bar (Right Sidebar) */}
          <div className={`copilot-panel ${copilotPanelCollapsed ? 'collapsed' : ''}`}>
            <div className="copilot-panel-header">
              <IconButton 
                iconName="auto_awesome"
                variant="transparent"
                onClick={() => setCopilotPanelCollapsed(!copilotPanelCollapsed)}
                tooltip="AI Copilot"
                className="copilot-icon"
              />
            </div>
            {!copilotPanelCollapsed && (
              <div className="copilot-panel-content">
                {/* Copilot content would go here */}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
