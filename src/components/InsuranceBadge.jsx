import React from 'react';
import Badge from './Badge';
import Tooltip from './Tooltip';
import Icon from './Icon';
import '../styles/InsuranceBadge.css';

/**
 * Insurance status badge with tooltip
 * Displays insurance name with status indicator and detailed tooltip on hover
 */
const InsuranceBadge = ({ insurance, status = 'active', priority = 'primary' }) => {
  // Map status to visual properties
  const statusConfig = {
    active: {
      variant: 'insurance-active',
      icon: 'check_circle',
      statusText: 'Active',
      statusIcon: 'check_circle',
      bgClass: 'insurance-badge-active'
    },
    inconclusive: {
      variant: 'insurance-inconclusive',
      icon: 'warning_amber',
      statusText: 'Inconclusive',
      statusIcon: 'warning_amber',
      bgClass: 'insurance-badge-inconclusive'
    },
    failed: {
      variant: 'insurance-failed',
      icon: 'dangerous',
      statusText: 'Failed',
      statusIcon: 'dangerous',
      bgClass: 'insurance-badge-failed'
    }
  };

  const config = statusConfig[status] || statusConfig.active;

  // Map priority to label
  const priorityLabels = {
    primary: 'Primary',
    secondary: 'Secondary',
    tertiary: 'Tertiary'
  };

  const priorityLabel = priorityLabels[priority] || 'Primary';

  // Build tooltip content as JSX
  const tooltipContent = (
    <div className="insurance-tooltip-content">
      <div className="insurance-tooltip-title">
        {priorityLabel}: {insurance}
      </div>
      <div className="insurance-tooltip-status">
        <Icon name={config.statusIcon} size={24} />
        <span className="insurance-tooltip-status-text">{config.statusText}</span>
      </div>
    </div>
  );

  return (
    <div className="insurance-badge-wrapper">
      <Tooltip 
        content={tooltipContent}
        position="bottom"
      >
        <Badge 
          variant={config.variant}
          iconName={config.icon}
          className={config.bgClass}
        >
          {insurance}
        </Badge>
      </Tooltip>
    </div>
  );
};

export default InsuranceBadge;
