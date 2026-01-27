import React from 'react';
import '../styles/ChargesHoverCard.css';

const ChargesHoverCard = ({ chargesDetails }) => {
  if (!chargesDetails) return null;

  const { copay = 0, deductible = 0, balance = 0 } = chargesDetails;
  const total = copay + deductible + balance;

  return (
    <div className="charges-hover-card">
      <div className="charges-hover-header">
        <div className="charges-hover-title">Charges</div>
      </div>

      <div className="charges-hover-content">
        <div className="charges-hover-list">
          <div className="charges-hover-item">
            <div className="charges-hover-label">Suggested Copay</div>
            <div className="charges-hover-value">${copay.toFixed(2)}</div>
          </div>

          <div className="charges-hover-item">
            <div className="charges-hover-label">Suggested Deductible</div>
            <div className="charges-hover-value">${deductible.toFixed(2)}</div>
          </div>

          <div className="charges-hover-item">
            <div className="charges-hover-label">Balance</div>
            <div className="charges-hover-value">${balance.toFixed(2)}</div>
          </div>

          <div className="charges-hover-divider"></div>

          <div className="charges-hover-item charges-hover-total">
            <div className="charges-hover-label">Total</div>
            <div className="charges-hover-value">${total.toFixed(2)}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChargesHoverCard;
