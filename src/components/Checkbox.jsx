import React from 'react';
import Icon from './Icon';
import '../styles/Checkbox.css';

const Checkbox = ({ checked = false, indeterminate = false, disabled = false, onChange }) => {
  return (
    <div className="checkbox-wrapper">
      <div 
        className={`checkbox ${checked ? 'checked' : ''} ${indeterminate ? 'indeterminate' : ''} ${disabled ? 'disabled' : ''}`}
        onClick={!disabled ? onChange : undefined}
        role="checkbox"
        aria-checked={checked}
      >
        {checked && !indeterminate && (
          <Icon name="check" />
        )}
        {indeterminate && (
          <span className="indeterminate-icon">−</span>
        )}
      </div>
    </div>
  );
};

export default Checkbox;
