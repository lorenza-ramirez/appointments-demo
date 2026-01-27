import React from 'react';
import Icon from './Icon';
import Tooltip from './Tooltip';
import '../styles/IconButton.css';

const IconButton = ({ 
  icon,
  iconName = null,
  onClick,
  disabled = false,
  variant = 'default',
  tooltip = '',
  className = ''
}) => {
  // Support both icon prop (for backward compatibility) and iconName (preferred)
  const iconElement = iconName ? <Icon name={iconName} /> : icon;

  const button = (
    <button
      className={`icon-btn icon-btn-${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={tooltip || 'Button'}
    >
      {iconElement}
    </button>
  );

  // Wrap with tooltip if tooltip text is provided
  if (tooltip) {
    return (
      <Tooltip text={tooltip} position="bottom">
        {button}
      </Tooltip>
    );
  }

  return button;
};

export default IconButton;
