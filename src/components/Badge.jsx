import React from 'react';
import Icon from './Icon';
import '../styles/Badge.css';

const Badge = ({ 
  children, 
  variant = 'default',
  icon = null,
  iconName = null,
  className = ''
}) => {
  // Support both icon prop (for backward compatibility) and iconName (preferred)
  const iconElement = iconName ? <Icon name={iconName} /> : icon;

  return (
    <div className={`badge badge-${variant} ${className}`}>
      {iconElement && <span className="badge-icon">{iconElement}</span>}
      <span className="badge-text">{children}</span>
    </div>
  );
};

export default Badge;
