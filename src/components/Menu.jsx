import React, { useState, useRef, useEffect } from 'react';
import Icon from './Icon';
import '../styles/Menu.css';

/**
 * Menu component for dropdown actions
 */
const Menu = ({ trigger, children, align = 'right' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current && 
        !menuRef.current.contains(event.target) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleTriggerClick = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="menu-container">
      <div ref={triggerRef} onClick={handleTriggerClick}>
        {trigger}
      </div>
      
      {isOpen && (
        <div 
          ref={menuRef} 
          className={`menu-dropdown menu-dropdown-${align}`}
        >
          <div className="menu-items">
            {React.Children.map(children, (child) => {
              if (React.isValidElement(child)) {
                return React.cloneElement(child, {
                  onClick: (e) => {
                    if (child.props.onClick) {
                      child.props.onClick(e);
                    }
                    setIsOpen(false);
                  }
                });
              }
              return child;
            })}
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * MenuItem component
 */
export const MenuItem = ({ icon, iconName, children, onClick, disabled = false }) => {
  const iconElement = iconName ? <Icon name={iconName} /> : icon;

  return (
    <button
      className={`menu-item ${disabled ? 'menu-item-disabled' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {iconElement && <span className="menu-item-icon">{iconElement}</span>}
      <span className="menu-item-text">{children}</span>
    </button>
  );
};

export default Menu;
