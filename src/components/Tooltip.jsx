import React, { useState } from 'react';
import '../styles/Tooltip.css';

const Tooltip = ({ children, text, content, position = 'bottom' }) => {
  const [isVisible, setIsVisible] = useState(false);

  // Support both text (string) and content (JSX)
  const tooltipContent = content || text;

  if (!tooltipContent) {
    return children;
  }

  return (
    <div 
      className="tooltip-wrapper"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div className={`tooltip tooltip-${position}`}>
          <div className="tooltip-arrow" />
          <div className="tooltip-content">
            {tooltipContent}
          </div>
        </div>
      )}
    </div>
  );
};

export default Tooltip;
