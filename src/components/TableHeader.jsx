import React from 'react';
import Checkbox from './Checkbox';
import '../styles/TableHeader.css';

const TableHeader = ({ showDateTimeColumn = false }) => {
  const firstColumnWidth = showDateTimeColumn ? '200px' : '85px';
  const firstColumnLabel = showDateTimeColumn ? 'Date and Time' : 'Time';
  
  return (
    <div className="table-header">
      <div className="table-header-content">
        <div className="left-utility">
          <Checkbox />
        </div>
        <div className="header-cell" style={{ width: firstColumnWidth }}>
          <span>{firstColumnLabel}</span>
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
