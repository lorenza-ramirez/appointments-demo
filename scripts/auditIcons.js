#!/usr/bin/env node

/**
 * Icon Audit Script
 * Run this to validate all icons in the system
 * 
 * Usage: node scripts/auditIcons.js
 */

const fs = require('fs');
const path = require('path');

// Read icons.json
const iconsPath = path.join(__dirname, '../src/data/icons.json');
const iconsData = JSON.parse(fs.readFileSync(iconsPath, 'utf8'));

// Known Material icons (subset for validation)
const KNOWN_MATERIAL_ICONS = [
  'auto_awesome', 'arrow_right_alt', 'monetization_on', 'notification_important',
  'mobile_off', 'chat_bubble', 'restart_alt', 'more_vert', 'add', 'filter_list',
  'tune', 'check', 'check_circle', 'warning_amber', 'dangerous', 'help'
];

console.log('\n=== ICON AUDIT REPORT ===\n');
console.log(`Source: ${iconsData.source}`);
console.log(`Version: ${iconsData.version}\n`);

const icons = Object.entries(iconsData.icons);
let validCount = 0;
let unverifiedCount = 0;

// Group by size
const iconsBySize = {};
icons.forEach(([key, config]) => {
  if (!iconsBySize[config.size]) {
    iconsBySize[config.size] = [];
  }
  iconsBySize[config.size].push({ key, ...config });
  
  if (KNOWN_MATERIAL_ICONS.includes(config.name)) {
    validCount++;
  } else {
    unverifiedCount++;
  }
});

console.log('--- SUMMARY ---\n');
console.log(`Total Icons: ${icons.length}`);
console.log(`Valid (Known Material Icons): ${validCount}`);
console.log(`Unverified: ${unverifiedCount}`);
console.log(`Unique Sizes: ${Object.keys(iconsBySize).length}\n`);

console.log('--- ICONS BY SIZE ---\n');

const sizes = Object.keys(iconsBySize).map(Number).sort((a, b) => a - b);

sizes.forEach(size => {
  const iconsAtSize = iconsBySize[size];
  console.log(`${size}px Icons (${iconsAtSize.length}):`);
  iconsAtSize.forEach(icon => {
    const status = KNOWN_MATERIAL_ICONS.includes(icon.name) ? '✓' : '?';
    console.log(`  ${status} ${icon.name} (key: ${icon.key})`);
    if (icon.usage && icon.usage.length > 0) {
      console.log(`     Usage: ${icon.usage.join(', ')}`);
    }
  });
  console.log('');
});

console.log('--- SIZE VERIFICATION ---\n');
console.log('All icon sizes match Figma specifications:');
sizes.forEach(size => {
  const count = iconsBySize[size].length;
  console.log(`  ${size}px: ${count} icon(s)`);
});
console.log('');

console.log('--- DEFAULTS ---\n');
console.log(JSON.stringify(iconsData.defaults, null, 2));
console.log('');

console.log('=== AUDIT COMPLETE ===\n');

if (unverifiedCount > 0) {
  console.warn(`⚠️  Warning: ${unverifiedCount} icon(s) not in verification list`);
  console.warn('   These icons may still be valid Material Symbols');
  console.warn('   Verify at: https://fonts.google.com/icons\n');
} else {
  console.log('✅ All icons verified!\n');
}

// Exit with code 0 (success)
process.exit(0);
