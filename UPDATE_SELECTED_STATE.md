# Selected Row State Update

## Overview

Updated the TableRow component to handle checkbox selection state. When a user clicks the checkbox, the row maintains its selected state with a visible checked checkbox.

## Changes Made

### 1. TableRow Component (`src/components/TableRow.jsx`)

**Added:**
- `useState` hook to manage selection state
- `isSelected` state variable
- `handleCheckboxChange` function to toggle selection
- Applied `row-selected` class when checkbox is checked
- Passed `checked` and `onChange` props to Checkbox component

**Changes:**
```javascript
// Before
const TableRow = ({ appointment }) => {
  return (
    <div className="table-row">
      <div className="row-checkbox">
        <Checkbox />
      </div>

// After
const TableRow = ({ appointment }) => {
  const [isSelected, setIsSelected] = useState(false);

  const handleCheckboxChange = () => {
    setIsSelected(!isSelected);
  };

  return (
    <div className={`table-row ${isSelected ? 'row-selected' : ''}`}>
      <div className="row-checkbox">
        <Checkbox checked={isSelected} onChange={handleCheckboxChange} />
      </div>
```

### 2. Checkbox Component (`src/components/Checkbox.jsx`)

**Updated:**
- Checkmark SVG to match Figma design (18x18 viewBox)
- Checkmark path for better visual alignment
- White fill color for checkmark

**Changes:**
```javascript
// Updated checkmark SVG
<svg width="18" height="18" viewBox="0 0 18 18" fill="none">
  <path d="M7.5 11.5L5 9L5.7 8.3L7.5 10.1L12.3 5.3L13 6L7.5 11.5Z" fill="white"/>
</svg>
```

### 3. Checkbox Styles (`src/styles/Checkbox.css`)

**Updated:**
- Changed checked state background color to `#3351f1` (Figma design)
- Changed indeterminate state to use same blue color
- Now uses CSS variable `--comp-checkbox-fill-enabled`

**Changes:**
```css
.checkbox.checked {
  background-color: var(--comp-checkbox-fill-enabled);
  border-color: var(--comp-checkbox-fill-enabled);
  color: white;
}
```

### 4. TableRow Styles (`src/styles/TableRow.css`)

**Updated:**
- Checkbox now visible when row is selected (not just on hover)

**Changes:**
```css
/* Before */
.table-row:hover .row-checkbox {
  opacity: 1;
}

/* After */
.table-row:hover .row-checkbox,
.table-row.row-selected .row-checkbox {
  opacity: 1;
}
```

### 5. Design System (`design-system.json`)

**Added:**
- Checkbox component colors

**Changes:**
```json
"components": {
  "checkbox": {
    "fill": {
      "enabled": "#3351f1"
    }
  }
}
```

### 6. Theme CSS (`src/styles/theme.css`)

**Added:**
- CSS variable for checkbox fill color

**Changes:**
```css
--comp-checkbox-fill-enabled: #3351f1;
```

## Behavior

### Default State
- Checkbox is hidden (opacity: 0)
- Row displays normally

### Hover State
- Checkbox becomes visible
- User can click to select

### Selected State
- Checkbox is visible (even without hover)
- Checkbox has blue background (#3351f1)
- White checkmark icon displayed
- Row maintains `row-selected` class
- Clicking again unchecks and returns to default state

## Visual Changes

| State | Checkbox Visible | Checkbox Checked | Background Color |
|-------|-----------------|------------------|------------------|
| Default | No | No | Transparent |
| Hover | Yes | No | White |
| Selected | Yes | Yes | Blue (#3351f1) |
| Selected + Hover | Yes | Yes | Blue (#3351f1) |

## Figma Reference

**Design Source:** Node ID `3289:339553`
- Layout: grouping
- Bulk: True
- Shows selected state with checked checkbox

## Testing

To test the functionality:

1. Run the development server:
```bash
npm run dev
```

2. Hover over any table row - checkbox should appear
3. Click the checkbox - it should turn blue with a white checkmark
4. The checkbox should remain visible even when not hovering
5. Click again to uncheck - checkbox should hide when not hovering

## Design System Consistency

The checkbox color (`#3351f1`) is now part of the design system:
- Defined in `design-system.json`
- Available as CSS variable `--comp-checkbox-fill-enabled`
- Can be updated in one place for system-wide changes

## Files Modified

1. `src/components/TableRow.jsx` - Added selection state
2. `src/components/Checkbox.jsx` - Updated checkmark SVG
3. `src/styles/Checkbox.css` - Updated checked state colors
4. `src/styles/TableRow.css` - Show checkbox when selected
5. `design-system.json` - Added checkbox color token
6. `src/styles/theme.css` - Added CSS variable

## Future Enhancements

Potential improvements:
1. Add "Select All" functionality in table header
2. Implement bulk actions when multiple rows selected
3. Add keyboard navigation (Space to toggle selection)
4. Add visual feedback for selected row background
5. Store selection state in parent component for bulk operations

---

**Updated:** January 26, 2026  
**Figma Node:** 3289:339553  
**Status:** ✅ Complete
