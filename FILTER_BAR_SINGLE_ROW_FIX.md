# Filter Bar - Single Row Fix

## Problem (Previous Implementation)

The previous implementation was **WRONG** because it created TWO different layouts:
1. One layout when no filters applied (Filter | Display)
2. A separate "active-filters-bar" below when filters were applied

This resulted in:
- ❌ A second row/bar appearing below the main header
- ❌ Red badge on Filter button when filters applied
- ❌ Does not match design

## Solution (Correct Implementation)

**ONE BAR** that expands inline when filters are applied.

### Layout Structure

```
┌─────────────────────────────────────────────────────────────────────┐
│  [Filter] [Chip1] [Chip2] [Chip3]...    [Display] | [Clear] [Save]  │
│   └─ Left side ────────────────────┘    └─ Right side ────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
```

### When NO filters applied:
```
[Filter]                                              [Display]
```

### When filters ARE applied:
```
[Filter] [Date & Time] [is] [Today] [x]              [Display] | [Clear] [Save View]
         └─ FilterChip components ──┘
```

## Key Changes

### 1. Created FilterChip Component

**File**: `src/components/FilterChip.jsx`

Individual chip component that shows:
- **Label**: Filter name (e.g., "Date and Time")
- **Operator**: "is" (can be extended for other operators)
- **Value**: Filter value (e.g., "Today", "12/1 - 12/15")
- **Remove button**: X icon to remove that specific filter

```jsx
<FilterChip
  label="Date and Time"
  operator="is"
  value="12/1/2026 - 12/15/2026"
  onRemove={() => clearFilter('dateTimeRange')}
/>
```

### 2. Rewrote FilterHeader (ONE BAR)

**File**: `src/components/FilterHeader.jsx`

**Structure**:
```jsx
<div className="filter-header">
  <div className="filter-header-bar">
    {/* LEFT SIDE */}
    <div className="filter-header-left">
      <Button>Filter</Button>
      {filtersApplied && (
        <div className="filter-chips-container">
          {appliedFilters.map(filter => (
            <FilterChip ... />
          ))}
        </div>
      )}
    </div>
    
    {/* RIGHT SIDE */}
    <div className="filter-header-right">
      <Button>Display</Button>
      {filtersApplied && (
        <>
          <Divider />
          <button onClick={clearAllFilters}>Clear</button>
          <Button onClick={handleSaveView}>Save View</Button>
        </>
      )}
    </div>
  </div>
</div>
```

**Key Points**:
- ✅ ONE container (`.filter-header-bar`) always
- ✅ Left side: Filter button + inline chips (when filters applied)
- ✅ Right side: Display button + Clear/Save View (when filters applied)
- ✅ NO badge on Filter button when filters applied
- ✅ NO second row/bar

### 3. Updated CSS

**File**: `src/styles/FilterHeader.css`

**New Structure**:
```css
.filter-header-bar {
  /* Single bar that contains everything */
  display: flex;
  justify-content: space-between;
}

.filter-header-left {
  /* Filter button + chips */
  display: flex;
  gap: 8px;
  flex: 1;
}

.filter-chips-container {
  /* Chips wrap if needed */
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-header-right {
  /* Display + Clear + Save View */
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}
```

**Removed**:
- ❌ `.active-filters-bar` (separate row)
- ❌ `.filter-badge` (no badge when filters applied)
- ❌ Two-layout logic

### 4. Updated FilterFlyout Positioning

**File**: `src/components/FilterFlyout.jsx`

Since there's no longer a separate active-filters bar, the flyout position is consistent:

```javascript
// Before (WRONG):
const topPosition = hasActiveFilters() ? 'calc(101px + 42px)' : '101px';

// After (CORRECT):
const topPosition = '101px';
```

## Behavior

### Apply Filter
1. User applies a Date and Time filter
2. Chip appears **inline** next to Filter button
3. Right side shows: Display | Clear | Save View
4. **NO second bar appears**
5. **NO badge on Filter button**

### Remove Individual Filter
1. Click X on a chip
2. That filter is removed
3. Chip disappears
4. If last chip: Clear and Save View buttons hide

### Clear All Filters
1. Click "Clear" button
2. All filters removed
3. All chips disappear
4. Clear and Save View buttons hide
5. Back to: [Filter] [Display]

### Save View
1. Click "Save View" button
2. Console logs applied filters (stub for future implementation)
3. Ready to hook up to save view dialog

## Files Changed

### Created:
1. ✅ `src/components/FilterChip.jsx` - Individual filter chip
2. ✅ `src/styles/FilterChip.css` - Chip styling

### Modified:
3. ✅ `src/components/FilterHeader.jsx` - Single-bar layout
4. ✅ `src/styles/FilterHeader.css` - Inline layout styles
5. ✅ `src/components/FilterFlyout.jsx` - Fixed positioning

### Deprecated (not deleted, but unused):
- `src/components/SurfacedFilter.jsx` - No longer used
- `src/styles/SurfacedFilter.css` - No longer used

## Acceptance Criteria ✅

1. ✅ Apply Date and Time filter → chips appear in main bar next to Filter
2. ✅ Right side shows Display | Clear | Save View (with divider)
3. ✅ **NO second bar below**
4. ✅ **NO badge bubble on Filter when filters applied**
5. ✅ Remove a chip (x) updates results and chip disappears
6. ✅ Clear removes all chips and hides Clear/Save View

## Visual Comparison

### BEFORE (Wrong) ❌
```
Row 1: [Filter●1]                    [Display]
Row 2: [Chip] [Chip] [Chip]          [Clear All]
       └─ Separate active-filters-bar ────────┘
```

### AFTER (Correct) ✅
```
[Filter] [Chip] [Chip] [Chip]        [Display] | [Clear] [Save View]
└─────── Single bar with inline chips ─────────────────────────────┘
```

## Testing

1. Start server: `npm run dev:clean`
2. Open `http://localhost:3000`
3. Click Filter → Apply Date & Time filter
4. Verify:
   - Chip appears inline next to Filter button
   - No second bar
   - No badge on Filter
   - Clear and Save View appear on right
5. Click X on chip → chip disappears
6. Apply filter again → click Clear → all chips disappear

---

**Status**: ✅ Fixed
**Date**: 2026-01-27
**Design Reference**: Figma node 3708-100508
