import React, { useState, useEffect, useRef } from 'react';
import Button from './Button';
import IconButton from './IconButton';
import Divider from './Divider';
import Menu, { MenuItem } from './Menu';
import '../styles/PageHeader.css';

const BREAKPOINT = 1100; // Width threshold for responsive behavior

const PageHeader = () => {
  const [isCompact, setIsCompact] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const headerElement = headerRef.current;
    if (!headerElement) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const width = entry.contentRect.width;
        setIsCompact(width < BREAKPOINT);
      }
    });

    resizeObserver.observe(headerElement);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  const handleLiveEligibilityCheck = () => {
    console.log('Live Eligibility Check clicked');
  };

  const handleReviewCharges = () => {
    console.log('Review Charges clicked');
  };

  const handleWalkInPatient = () => {
    console.log('Walk-In Patient clicked');
  };

  return (
    <div className="page-header" ref={headerRef}>
      <div className="page-header-bar">
        <div className="page-header-tabs">
          <div className="tab-item">
            <span className="tab-text tab-inactive">All Appointments (876)</span>
          </div>
          <Divider orientation="vertical" />
          <div className="tab-item tab-active">
            <span className="tab-text">Check-in Today (80)</span>
          </div>
        </div>

        <div className="page-header-actions">
          {/* Desktop: Show inline actions */}
          {!isCompact && (
            <>
              <Button 
                variant="tertiary" 
                iconName="restart_alt"
                onClick={handleLiveEligibilityCheck}
              >
                Live Eligibility Check
              </Button>
              
              <Divider orientation="vertical" />
            </>
          )}
          
          {/* Overflow Menu */}
          <Menu
            trigger={
              <IconButton 
                iconName="more_vert"
                tooltip="More options"
              />
            }
            align="right"
          >
            {isCompact && (
              <>
                <MenuItem 
                  iconName="restart_alt"
                  onClick={handleLiveEligibilityCheck}
                >
                  Live Eligibility Check
                </MenuItem>
                <MenuItem onClick={handleReviewCharges}>
                  Review Charges
                </MenuItem>
              </>
            )}
          </Menu>
          
          {/* Desktop: Show Review Charges inline */}
          {!isCompact && (
            <Button 
              variant="secondary"
              onClick={handleReviewCharges}
            >
              Review Charges
            </Button>
          )}
          
          {/* Always visible primary CTA */}
          <Button 
            variant="primary" 
            iconName="add"
            onClick={handleWalkInPatient}
          >
            Walk-In Patient
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PageHeader;
