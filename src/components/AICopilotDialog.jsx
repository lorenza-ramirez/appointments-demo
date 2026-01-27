import React from 'react';
import Icon from './Icon';
import IconButton from './IconButton';
import '../styles/AICopilotDialog.css';

/**
 * AI Copilot Dialog - Shows AI-generated explanation of suggested charges
 */
const AICopilotDialog = ({ isOpen, onClose, chargesExplanation, position }) => {
  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Calculate dialog position
  const dialogStyle = position ? {
    top: `${position.top}px`,
    left: `${position.left}px`
  } : {};

  return (
    <div className="ai-copilot-overlay" onClick={handleOverlayClick}>
      <div className="ai-copilot-dialog" style={dialogStyle}>
        {/* Header */}
        <div className="ai-copilot-header">
          <div className="ai-copilot-header-content">
            <div className="ai-copilot-icon-wrapper">
              <Icon name="auto_awesome" size={20} />
            </div>
            <h2 className="ai-copilot-title">Athelas Copilot</h2>
          </div>
          <IconButton 
            iconName="close"
            onClick={onClose}
            variant="default"
          />
        </div>

        {/* Body */}
        <div className="ai-copilot-body">
          <div className="ai-copilot-content">
            <p className="ai-copilot-explanation">
              {chargesExplanation}
            </p>
            <a href="#" className="ai-copilot-link" onClick={(e) => e.preventDefault()}>
              Explain in detail
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AICopilotDialog;
