import React from 'react';
import '../styles/Divider.css';

const Divider = ({ orientation = 'vertical', className = '' }) => {
  return (
    <div className={`divider-container ${className}`} data-orientation={orientation}>
      <div className={`divider divider-${orientation}`} />
    </div>
  );
};

export default Divider;
