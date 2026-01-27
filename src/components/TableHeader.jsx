import React from 'react';
import Checkbox from './Checkbox';
import '../styles/TableHeader.css';

const TableHeader = () => {
  return (
    <div className="table-header">
      <div className="table-header-content">
        <div className="left-utility">
          <Checkbox />
        </div>
        <div className="header-cell" style={{ width: '85px' }}>
          <span>Time</span>
        </div>
        <div className="header-cell" style={{ width: '130px' }}>
          <span>Patient</span>
        </div>
        <div className="header-cell" style={{ width: '112px' }}>
          <span>Alerts</span>
        </div>
        <div className="header-cell" style={{ width: '318px' }}>
          <span>Insurance</span>
        </div>
        <div className="header-cell" style={{ width: '460px' }}>
          <span>Charges</span>
        </div>
        <div className="header-cell" style={{ width: '323px' }}>
          <span>Tags</span>
        </div>
      </div>
    </div>
  );
};

export default TableHeader;
