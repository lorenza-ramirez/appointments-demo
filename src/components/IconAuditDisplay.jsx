import React, { useEffect, useState } from 'react';
import Icon from './Icon';
import { auditIcons, getUniqueSizes, getIconsBySize } from '../utils/iconAudit';

/**
 * Icon Audit Display Component
 * Shows all icons with their configurations and validation status
 * Can be imported into App.jsx for testing/verification
 */
const IconAuditDisplay = () => {
  const [audit, setAudit] = useState(null);

  useEffect(() => {
    const results = auditIcons();
    setAudit(results);
    console.log('Icon Audit Results:', results);
  }, []);

  if (!audit) return <div>Loading audit...</div>;

  const sizes = getUniqueSizes();

  return (
    <div style={{ 
      padding: '40px',
      fontFamily: 'var(--font-family-main)',
      backgroundColor: 'var(--surface-base)'
    }}>
      <h1 style={{ marginBottom: '20px' }}>Icon System Audit</h1>
      
      {/* Summary */}
      <div style={{ 
        padding: '20px', 
        backgroundColor: 'var(--surface-neutral-lighter-variant1)',
        borderRadius: '8px',
        marginBottom: '30px'
      }}>
        <h2 style={{ marginTop: 0 }}>Summary</h2>
        <p><strong>Total Icons:</strong> {audit.total}</p>
        <p><strong>Valid (Known Material Icons):</strong> {audit.valid}</p>
        <p><strong>Unverified:</strong> {audit.unverified}</p>
        <p><strong>Source:</strong> {audit.source}</p>
        <p><strong>Version:</strong> {audit.version}</p>
      </div>

      {/* Icons by Size */}
      <h2>Icons by Size</h2>
      {sizes.map(size => {
        const iconsAtSize = getIconsBySize(size);
        return (
          <div key={size} style={{ marginBottom: '30px' }}>
            <h3 style={{ 
              padding: '10px', 
              backgroundColor: 'var(--surface-neutral-lighter-variant2)',
              borderRadius: '4px'
            }}>
              {size}px Icons ({iconsAtSize.length})
            </h3>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
              gap: '15px',
              marginTop: '15px'
            }}>
              {iconsAtSize.map(icon => (
                <div 
                  key={icon.key}
                  style={{
                    padding: '15px',
                    border: '1px solid var(--shape-on-surface-outlines)',
                    borderRadius: '8px',
                    textAlign: 'center',
                    backgroundColor: 'var(--surface-neutral-lighter-surface)'
                  }}
                >
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center',
                    height: '40px',
                    marginBottom: '10px'
                  }}>
                    <Icon name={icon.key} />
                  </div>
                  <div style={{ fontSize: '12px', fontWeight: 'bold' }}>
                    {icon.name}
                  </div>
                  <div style={{ fontSize: '10px', color: '#666', marginTop: '5px' }}>
                    {icon.size}px
                  </div>
                  {icon.usage && icon.usage.length > 0 && (
                    <div style={{ 
                      fontSize: '10px', 
                      color: '#999', 
                      marginTop: '8px',
                      fontStyle: 'italic'
                    }}>
                      {icon.usage[0]}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {/* Defaults */}
      <div style={{ 
        padding: '20px', 
        backgroundColor: 'var(--surface-neutral-lighter-variant1)',
        borderRadius: '8px',
        marginTop: '30px'
      }}>
        <h2 style={{ marginTop: 0 }}>Default Settings</h2>
        <pre style={{ 
          backgroundColor: 'white',
          padding: '15px',
          borderRadius: '4px',
          overflow: 'auto'
        }}>
          {JSON.stringify(audit.defaults, null, 2)}
        </pre>
      </div>

      {/* Full Audit Data */}
      <details style={{ marginTop: '30px' }}>
        <summary style={{ 
          cursor: 'pointer',
          padding: '10px',
          backgroundColor: 'var(--surface-neutral-lighter-variant2)',
          borderRadius: '4px',
          fontWeight: 'bold'
        }}>
          View Full Audit Data (JSON)
        </summary>
        <pre style={{ 
          marginTop: '10px',
          padding: '20px',
          backgroundColor: 'white',
          border: '1px solid var(--shape-on-surface-outlines)',
          borderRadius: '4px',
          overflow: 'auto',
          fontSize: '12px'
        }}>
          {JSON.stringify(audit, null, 2)}
        </pre>
      </details>
    </div>
  );
};

export default IconAuditDisplay;
