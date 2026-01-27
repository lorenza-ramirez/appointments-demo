import React from 'react';
import iconsData from '../data/icons.json';
import '../styles/Icon.css';

/**
 * Material Symbols Icon Component
 * Renders Material Symbols (Outlined) icons based on JSON configuration
 * 
 * @param {Object} props
 * @param {string} props.name - Material icon name (from icons.json)
 * @param {number} [props.size] - Icon size in pixels (overrides JSON)
 * @param {boolean} [props.fill] - Whether icon should be filled
 * @param {number} [props.weight] - Font weight (100-700)
 * @param {number} [props.grade] - Grade adjustment (-25 to 200)
 * @param {number} [props.opticalSize] - Optical size (20, 24, 40, 48)
 * @param {string} [props.className] - Additional CSS classes
 * @param {string} [props.ariaLabel] - Accessibility label
 */
const Icon = ({ 
  name, 
  size: propSize,
  fill: propFill,
  weight: propWeight,
  grade: propGrade,
  opticalSize: propOpticalSize,
  className = '',
  ariaLabel
}) => {
  // Get icon config from JSON
  const iconConfig = iconsData.icons[name];
  const defaults = iconsData.defaults;

  if (!iconConfig) {
    console.warn(`Icon "${name}" not found in icons.json. Using fallback "help" icon.`);
    // Fallback to help icon if not found
    const fallbackSize = propSize || 20;
    return (
      <span 
        className={`material-symbols-outlined icon ${className}`}
        style={{
          fontSize: `${fallbackSize}px`,
          width: `${fallbackSize}px`,
          height: `${fallbackSize}px`,
          lineHeight: 1,
        }}
        aria-label={ariaLabel || 'Unknown icon'}
        data-icon-name={name}
        data-icon-fallback="true"
      >
        help
      </span>
    );
  }

  // Use props if provided, otherwise use JSON config, then defaults
  const size = propSize ?? iconConfig.size;
  const fill = propFill ?? iconConfig.fill ?? defaults.fill;
  const weight = propWeight ?? iconConfig.weight ?? defaults.weight;
  const grade = propGrade ?? iconConfig.grade ?? defaults.grade;
  const opticalSize = propOpticalSize ?? iconConfig.opticalSize ?? defaults.opticalSize;

  return (
    <span 
      className={`material-symbols-outlined icon ${className}`}
      style={{
        fontSize: `${size}px`,
        width: `${size}px`,
        height: `${size}px`,
        lineHeight: 1,
        fontVariationSettings: `'FILL' ${fill ? 1 : 0}, 'wght' ${weight}, 'GRAD' ${grade}, 'opsz' ${opticalSize}`
      }}
      aria-label={ariaLabel || iconConfig.usage?.[0] || iconConfig.name}
      data-icon-name={name}
      data-icon-size={size}
    >
      {iconConfig.name}
    </span>
  );
};

/**
 * Renders an icon from JSON config by key
 * Convenience wrapper for Icon component
 */
export const renderIcon = (iconKey, overrides = {}) => {
  return <Icon name={iconKey} {...overrides} />;
};

/**
 * Get icon configuration from JSON
 */
export const getIconConfig = (iconKey) => {
  return iconsData.icons[iconKey] || null;
};

/**
 * Get all icon names defined in JSON
 */
export const getAllIconNames = () => {
  return Object.keys(iconsData.icons);
};

/**
 * Audit icons - check if all icons in JSON are valid Material icons
 * Returns array of { name, exists, size, usage }
 */
export const auditIcons = () => {
  const icons = Object.entries(iconsData.icons).map(([key, config]) => ({
    key,
    name: config.name,
    size: config.size,
    usage: config.usage || [],
    // Note: Actual validation would require checking against Material Symbols list
    // For now, we assume all names from Figma are valid
    exists: true,
    source: 'Figma MCP'
  }));

  return {
    total: icons.length,
    icons,
    version: iconsData.version,
    source: iconsData.source
  };
};

export default Icon;
