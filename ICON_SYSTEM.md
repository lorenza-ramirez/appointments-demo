# Material Symbols Icon System

## Overview

This project uses **Material Symbols (Outlined)** icons exclusively, driven by JSON configuration extracted from Figma via MCP.

All icons are sourced from Google's Material Symbols font and rendered consistently across the application.

## Implementation

### 1. Icon Source

**Font**: Material Symbols Outlined (Variable Font)  
**CDN**: Google Fonts  
**Loaded in**: `index.html`

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
```

### 2. JSON Configuration

**Location**: `src/data/icons.json`

Each icon is defined with:
- `name`: Material icon name (from Figma)
- `size`: Icon size in pixels (from Figma)
- `usage`: Array of where the icon is used
- Optional: `fill`, `weight`, `grade`, `opticalSize`

**Example**:
```json
{
  "auto_awesome": {
    "name": "auto_awesome",
    "size": 20,
    "usage": ["AI assist button", "IconButton in collect actions"]
  }
}
```

### 3. Icon Component

**Location**: `src/components/Icon.jsx`

**Usage**:
```jsx
import Icon from './components/Icon';

// Basic usage (size from JSON)
<Icon name="add" />

// Override size
<Icon name="add" size={24} />

// With custom styling
<Icon name="check" className="my-icon" />

// Filled variant
<Icon name="star" fill={true} />
```

### 4. Component Integration

All UI components support icons via `iconName` prop:

**Button**:
```jsx
<Button iconName="add">Add Item</Button>
<Button iconName="arrow_right_alt" iconPosition="right">Next</Button>
```

**IconButton**:
```jsx
<IconButton iconName="more_vert" tooltip="Options" />
```

**Badge**:
```jsx
<Badge iconName="check_circle">Verified</Badge>
```

## Icon Inventory

### Icons by Size

#### 14px Icons
- `restart_alt` - Live Eligibility Check button, Refresh actions
- `arrow_right_alt` - Collect button, Navigation arrows
- `add` - Walk-In Patient button, Add actions
- `filter_list` - Filter button, Filtering controls
- `tune` - Display button, Settings/tuning controls

#### 16px Icons
- `monetization_on` - Charge badges, Balance indicators, Payment icons
- `notification_important` - Alert badges, Notification counters
- `check_circle` - Insurance status, Success badges
- `warning_amber` - Insurance warnings, Caution indicators
- `dangerous` - Error states, Critical warnings

#### 18px Icons
- `check` - Checkbox checkmark, Success indicators

#### 20px Icons
- `auto_awesome` - AI assist button, IconButton in collect actions
- `mobile_off` - Mobile status, Disabled mobile indicator
- `chat_bubble` - Notes icon, Chat/messaging features
- `more_vert` - More options menu, Vertical ellipsis

## Icon Audit

Run the audit utility to verify all icons:

```javascript
import { logAudit } from './utils/iconAudit';

// In console or component
logAudit();
```

**Output**:
```
=== ICON AUDIT REPORT ===

Total Icons: 15
Valid (Known Material Icons): 15
Unverified: 0
Source: Figma MCP - Material Symbols Outlined
Version: 1.0.0

--- ICON DETAILS ---

14px Icons (5):
  ✓ restart_alt (restart_alt)
     Usage: Live Eligibility Check button, Refresh actions
  ✓ arrow_right_alt (arrow_right_alt)
     Usage: Collect button, Navigation arrows
  ...

--- SIZE MATCH VERIFICATION ---

All icon sizes match Figma specifications:
  14px: 5 icon(s)
  16px: 5 icon(s)
  18px: 1 icon(s)
  20px: 4 icon(s)
```

## Adding New Icons

### 1. From Figma

When Figma provides a new icon via MCP:

1. Note the icon name (e.g., `data-name="new_icon"`)
2. Note the size (e.g., `size-[24px]`)
3. Add to `src/data/icons.json`:

```json
{
  "new_icon": {
    "name": "new_icon",
    "size": 24,
    "usage": ["Description of where it's used"]
  }
}
```

4. Use in components:
```jsx
<Icon name="new_icon" />
```

### 2. Manual Addition

If adding an icon not from Figma:

1. Check it exists in Material Symbols: https://fonts.google.com/icons
2. Add to `icons.json` with appropriate size
3. Add to `KNOWN_MATERIAL_ICONS` in `src/utils/iconAudit.js`

## Icon Variants

Material Symbols supports customization:

### Fill
```jsx
<Icon name="star" fill={true} />  // Filled star
<Icon name="star" fill={false} /> // Outlined star (default)
```

### Weight
```jsx
<Icon name="home" weight={300} /> // Light
<Icon name="home" weight={400} /> // Regular (default)
<Icon name="home" weight={700} /> // Bold
```

### Grade
```jsx
<Icon name="check" grade={-25} /> // Lighter
<Icon name="check" grade={0} />   // Normal (default)
<Icon name="check" grade={200} /> // Heavier
```

### Optical Size
```jsx
<Icon name="search" opticalSize={20} /> // Small
<Icon name="search" opticalSize={48} /> // Large
```

## Best Practices

### ✅ DO

- Use `iconName` prop in components
- Define all icons in `icons.json`
- Use exact sizes from Figma
- Use Material icon names as-is
- Run audit to verify icons
- Use descriptive usage comments

### ❌ DON'T

- Use inline SVGs for icons
- Hardcode icon sizes in components
- Import other icon libraries (Heroicons, Lucide, etc.)
- Normalize sizes unless Figma specifies
- Use non-Material icon names
- Skip JSON configuration

## Troubleshooting

### Icon Not Appearing

1. **Check JSON**: Verify icon is in `icons.json`
2. **Check Name**: Ensure name matches Material Symbols
3. **Check Font**: Confirm Material Symbols font loaded in Network tab
4. **Check Console**: Look for warnings about missing icons

### Wrong Size

1. **Check JSON**: Verify size matches Figma
2. **Check Override**: Remove any `size` prop overrides
3. **Check CSS**: Ensure no conflicting CSS

### Fallback Icon (Help)

If you see a "help" icon instead of your icon:
1. Icon name not found in `icons.json`
2. Check console for warning message
3. Add icon to JSON configuration

## Migration from SVGs

If you have existing inline SVGs:

1. Identify the Material icon equivalent
2. Add to `icons.json`
3. Replace SVG with `iconName` prop

**Before**:
```jsx
<Button 
  icon={
    <svg viewBox="0 0 14 14">
      <path d="M7 2v10M2 7h10" />
    </svg>
  }
>
  Action
</Button>
```

**After**:
```jsx
<Button iconName="add">
  Action
</Button>
```

## Size Guidelines

Based on Figma specifications:

| Context | Size | Icons |
|---------|------|-------|
| Small buttons | 14px | add, arrow_right_alt, restart_alt, filter_list, tune |
| Badges/Chips | 16px | monetization_on, notification_important, check_circle, warning_amber, dangerous |
| Checkbox | 18px | check |
| Icon buttons | 20px | auto_awesome, mobile_off, chat_bubble, more_vert |

## Testing Icons

Create a test page to view all icons:

```jsx
import Icon from './components/Icon';
import { getAllIconNames, getIcon } from './utils/iconAudit';

function IconGallery() {
  const iconNames = getAllIconNames();
  
  return (
    <div style={{ padding: '20px' }}>
      <h2>Icon Gallery</h2>
      {iconNames.map(name => {
        const config = getIcon(name);
        return (
          <div key={name} style={{ margin: '10px', display: 'inline-block', textAlign: 'center' }}>
            <Icon name={name} />
            <div style={{ fontSize: '10px' }}>
              {name}<br/>
              {config.size}px
            </div>
          </div>
        );
      })}
    </div>
  );
}
```

## Resources

- [Material Symbols Icons](https://fonts.google.com/icons)
- [Material Symbols Guide](https://developers.google.com/fonts/docs/material_symbols)
- [Variable Fonts Spec](https://fonts.google.com/knowledge/glossary/variable_fonts)

## Version

**Current Version**: 1.0.0  
**Last Updated**: January 26, 2026  
**Icon Count**: 15  
**Source**: Figma MCP
