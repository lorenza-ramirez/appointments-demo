import React, { useState } from 'react';
import IconButton from './IconButton';
import Button from './Button';
import AICopilotDialog from './AICopilotDialog';
import '../styles/PinnedCollectLayer.css';

const PinnedCollectLayer = ({ appointments, timeGroups, activeView = 'today' }) => {
  const [aiDialogOpen, setAiDialogOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [dialogPosition, setDialogPosition] = useState(null);

  const handleCollectClick = (e, appointmentId) => {
    e.stopPropagation();
    console.log('Collect action for appointment:', appointmentId);
  };

  const handleAIClick = (e, appointment) => {
    e.stopPropagation();
    
    // Calculate position relative to the button clicked
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    
    // Position dialog to the left of the button with some offset
    const position = {
      top: rect.top,
      left: rect.left - 420 // 408px dialog width + 12px spacing
    };
    
    // Ensure dialog doesn't go off-screen
    if (position.left < 20) {
      position.left = 20;
    }
    if (position.top < 20) {
      position.top = 20;
    }
    
    setDialogPosition(position);
    setSelectedAppointment(appointment);
    setAiDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setAiDialogOpen(false);
    setSelectedAppointment(null);
    setDialogPosition(null);
  };

  // Generate AI explanation based on appointment charges
  const generateChargesExplanation = (appointment) => {
    if (!appointment || !appointment.chargesDetails) {
      return "No charge information available for this appointment.";
    }

    const { copay, deductible, balance } = appointment.chargesDetails;
    const totalCharge = copay + deductible + balance;

    return `Total suggested charge for this visit: $${totalCharge.toFixed(2)}.`;
  };

  // Calculate row positions matching the table structure
  const renderCollectCells = () => {
    const cells = [];
    
    // Add header cell
    cells.push(
      <div key="header" className="collect-cell collect-header-cell">
        <span></span>
      </div>
    );

    // Add cells for each time group
    timeGroups.forEach((group, groupIndex) => {
      // Time group header spacer - don't render for "All Appointments" view
      if (activeView !== 'all') {
        cells.push(
          <div key={`group-${groupIndex}`} className="collect-cell collect-group-spacer">
          </div>
        );
      }

      // Only render cells if group is expanded
      if (group.expanded) {
        // Filter appointments for this time group (by hour only)
        const [hourPart, period] = group.time.split(' ');
        const hourStr = hourPart.split(':')[0];
        
        const groupAppointments = appointments.filter(apt => {
          const aptTime = apt.time.toLowerCase();
          return aptTime.startsWith(`${hourStr}:`) && aptTime.includes(period);
        });

        // Add collect cell for each appointment
        groupAppointments.forEach((appointment, aptIndex) => {
          // Generate unique, stable key
          // Priority: appointment.id > composite > fallback with index
          const uniqueKey = appointment.id 
            ? `collect-${groupIndex}-${appointment.id}` 
            : `collect-${groupIndex}-${appointment.time}-${appointment.patient}-${aptIndex}`;

          cells.push(
            <div 
              key={uniqueKey} 
              className="collect-cell collect-row-cell"
              onClick={(e) => e.stopPropagation()}
            >
              <IconButton 
                iconName="auto_awesome"
                tooltip="AI Copilot"
                onClick={(e) => handleAIClick(e, appointment)}
                className="ai-copilot-button"
              />
              <Button 
                variant="secondary"
                iconName="arrow_right_alt"
                iconPosition="right"
                onClick={(e) => handleCollectClick(e, appointment.id)}
              >
                Collect
              </Button>
            </div>
          );
        });
      }
    });

    return cells;
  };

  return (
    <>
      <div className="pinned-collect-layer">
        {renderCollectCells()}
      </div>
      
      {/* AI Copilot Dialog */}
      <AICopilotDialog 
        isOpen={aiDialogOpen}
        onClose={handleCloseDialog}
        chargesExplanation={selectedAppointment ? generateChargesExplanation(selectedAppointment) : ''}
        position={dialogPosition}
      />
    </>
  );
};

export default PinnedCollectLayer;
