import React from 'react';
import '../styles/AlertsHoverCard.css';

const AlertsHoverCard = ({ alerts }) => {
  if (!alerts || alerts.length === 0) return null;

  return (
    <div className="alerts-hover-card">
      <div className="alerts-hover-header">
        <div className="alerts-hover-title">Alerts</div>
      </div>

      <div className="alerts-hover-content">
        <div className="alerts-hover-list">
          {alerts.map((alert, index) => (
            <div key={index} className="alerts-hover-item">
              <span className="material-symbols-outlined alerts-hover-icon">
                notification_important
              </span>
              <div className="alerts-hover-text">{alert}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AlertsHoverCard;
