import React from 'react';
import Icon from './Icon';
import '../styles/Button.css';

const Button = ({ 
  children, 
  variant = 'secondary', 
  size = 'medium',
  icon = null,
  iconName = null,
  iconPosition = 'left',
  onClick,
  disabled = false,
  className = ''
}) => {
  // Support both icon prop (for backward compatibility) and iconName (preferred)
  const iconElement = iconName ? <Icon name={iconName} /> : icon;

  return (
    <button
      className={`btn btn-${variant} btn-${size} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {iconElement && iconPosition === 'left' && <span className="btn-icon btn-icon-left">{iconElement}</span>}
      {children}
      {iconElement && iconPosition === 'right' && <span className="btn-icon btn-icon-right">{iconElement}</span>}
    </button>
  );
};

export default Button;
