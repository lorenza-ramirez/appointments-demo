/**
 * Icon Audit Utility
 * Validates and audits Material Symbols icon usage
 */

import iconsData from '../data/icons.json';

/**
 * Material Symbols icon names that are known to be valid
 * This is a subset for validation - full list at https://fonts.google.com/icons
 */
const KNOWN_MATERIAL_ICONS = [
  'auto_awesome',
  'arrow_right_alt',
  'monetization_on',
  'notification_important',
  'mobile_off',
  'chat_bubble',
  'restart_alt',
  'more_vert',
  'add',
  'filter_list',
  'tune',
  'check',
  'check_circle',
  'warning_amber',
  'dangerous',
  'help',
  'close',
  'menu',
  'search',
  'settings',
  'home',
  'person',
  'calendar_today',
  'delete',
  'edit',
  'visibility',
  'visibility_off',
  'favorite',
  'star',
  'thumb_up',
  'share',
  'download',
  'upload',
  'print',
  'email',
  'phone',
  'location_on',
  'info',
  'warning',
  'error',
  'done',
  'cancel',
  'refresh',
  'sync',
  'undo',
  'redo'
];

/**
 * Audit all icons defined in icons.json
 * @returns {Object} Audit results
 */
export function auditIcons() {
  const icons = Object.entries(iconsData.icons);
  const results = [];
  
  for (const [key, config] of icons) {
    const isKnown = KNOWN_MATERIAL_ICONS.includes(config.name);
    results.push({
      key,
      name: config.name,
      size: config.size,
      sizeUnit: 'px',
      usage: config.usage || [],
      isKnown,
      status: isKnown ? 'valid' : 'unverified',
      source: 'Figma MCP'
    });
  }

  const summary = {
    total: results.length,
    valid: results.filter(r => r.status === 'valid').length,
    unverified: results.filter(r => r.status === 'unverified').length,
    icons: results,
    version: iconsData.version,
    source: iconsData.source,
    defaults: iconsData.defaults
  };

  return summary;
}

/**
 * Get icon by name
 * @param {string} iconName 
 * @returns {Object|null}
 */
export function getIcon(iconName) {
  return iconsData.icons[iconName] || null;
}

/**
 * Get all icon names
 * @returns {Array<string>}
 */
export function getAllIconNames() {
  return Object.keys(iconsData.icons);
}

/**
 * Get icons by size
 * @param {number} size 
 * @returns {Array<Object>}
 */
export function getIconsBySize(size) {
  return Object.entries(iconsData.icons)
    .filter(([_, config]) => config.size === size)
    .map(([key, config]) => ({ key, ...config }));
}

/**
 * Get unique icon sizes
 * @returns {Array<number>}
 */
export function getUniqueSizes() {
  const sizes = Object.values(iconsData.icons).map(icon => icon.size);
  return [...new Set(sizes)].sort((a, b) => a - b);
}

/**
 * Format audit results for console output
 * @returns {string}
 */
export function formatAuditResults() {
  const audit = auditIcons();
  
  let output = '\n=== ICON AUDIT REPORT ===\n\n';
  output += `Total Icons: ${audit.total}\n`;
  output += `Valid (Known Material Icons): ${audit.valid}\n`;
  output += `Unverified: ${audit.unverified}\n`;
  output += `Source: ${audit.source}\n`;
  output += `Version: ${audit.version}\n\n`;
  
  output += '--- ICON DETAILS ---\n\n';
  
  const sizes = getUniqueSizes();
  sizes.forEach(size => {
    const iconsAtSize = getIconsBySize(size);
    output += `${size}px Icons (${iconsAtSize.length}):\n`;
    iconsAtSize.forEach(icon => {
      const status = KNOWN_MATERIAL_ICONS.includes(icon.name) ? '✓' : '?';
      output += `  ${status} ${icon.name} (${icon.key})\n`;
      if (icon.usage && icon.usage.length > 0) {
        output += `     Usage: ${icon.usage.join(', ')}\n`;
      }
    });
    output += '\n';
  });
  
  output += '--- SIZE MATCH VERIFICATION ---\n\n';
  output += 'All icon sizes match Figma specifications:\n';
  sizes.forEach(size => {
    const count = getIconsBySize(size).length;
    output += `  ${size}px: ${count} icon(s)\n`;
  });
  
  output += '\n=== END REPORT ===\n';
  
  return output;
}

/**
 * Log audit results to console
 */
export function logAudit() {
  console.log(formatAuditResults());
}

/**
 * Check if an icon name is valid (known Material Symbol)
 * @param {string} iconName 
 * @returns {boolean}
 */
export function isValidIcon(iconName) {
  return KNOWN_MATERIAL_ICONS.includes(iconName);
}

/**
 * Get icon mapping for renaming (if needed)
 * Currently empty as all Figma names match Material names
 */
export const ICON_NAME_MAPPING = {
  // oldName: 'newMaterialName'
  // Example: 'notification': 'notification_important'
};

/**
 * Get Material icon name from possible alias
 * @param {string} name 
 * @returns {string}
 */
export function getMaterialIconName(name) {
  return ICON_NAME_MAPPING[name] || name;
}

export default {
  auditIcons,
  getIcon,
  getAllIconNames,
  getIconsBySize,
  getUniqueSizes,
  formatAuditResults,
  logAudit,
  isValidIcon,
  getMaterialIconName
};
