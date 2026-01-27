import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import '../styles/ChargesHoverCard.css';

const ChargesHoverCard = ({ chargesDetails, children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const wrapperRef = useRef(null);
  const cardRef = useRef(null);
  const hoverTimeoutRef = useRef(null);

  const updatePosition = () => {
    if (wrapperRef.current) {
      const rect = wrapperRef.current.getBoundingClientRect();
      setPosition({
        top: rect.bottom + 4, // 4px gap below the wrapper
        left: rect.left
      });
    }
  };

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    updatePosition();
    setIsVisible(true);
  };

  const handleMouseLeave = () => {
    // Small delay to prevent flickering when moving to the card
    hoverTimeoutRef.current = setTimeout(() => {
      setIsVisible(false);
    }, 150);
  };

  const handleCardMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
  };

  const handleCardMouseLeave = () => {
    setIsVisible(false);
  };

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      updatePosition();
      // Update position on scroll
      const handleScroll = () => updatePosition();
      window.addEventListener('scroll', handleScroll, true);
      return () => window.removeEventListener('scroll', handleScroll, true);
    }
  }, [isVisible]);

  if (!chargesDetails) return <div ref={wrapperRef}>{children}</div>;

  const { copay = 0, deductible = 0, balance = 0 } = chargesDetails;
  const total = copay + deductible + balance;

  const hoverCard = isVisible && createPortal(
    <div 
      ref={cardRef}
      className="charges-hover-card charges-hover-card-portal"
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`
      }}
      onMouseEnter={handleCardMouseEnter}
      onMouseLeave={handleCardMouseLeave}
    >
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
    </div>,
    document.body
  );

  return (
    <>
      <div 
        ref={wrapperRef}
        className="charges-badge-wrapper"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </div>
      {hoverCard}
    </>
  );
};

export default ChargesHoverCard;
