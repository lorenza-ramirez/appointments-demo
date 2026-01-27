# Filter Bar Layout - Visual Guide

## Layout States

### State 1: No Filters Applied

```
┌────────────────────────────────────────────────────────────┐
│  [🔍 Filter]              [⚙️ Display]                      │
│   └─ badge (1)                                              │
└────────────────────────────────────────────────────────────┘
```

**Components**:
- Filter button with badge (shows count even if not applied)
- Display button

---

### State 2: Filters Applied

```
┌────────────────────────────────────────────────────────────┐
│  [Date & Time: 12/1 - 12/15 ⨯] [Provider ⨯]               │
│  └─ SurfacedFilter chips (left)                            │
│                                                              │
│         [⚙️ Display] │ [Clear Filters] [Save View]         │
│         └─────────────┴────────────────────────────────────│
│              Right-side actions with divider                │
└────────────────────────────────────────────────────────────┘
```

**Left Side**:
- `<SurfacedFilter />` - Shows all applied filters as removable chips
- Each chip: `[Label: Value ⨯]`
- Click ⨯ to remove individual filter

**Right Side** (`.filter-actions-right`):
- Display button (⚙️ tune icon)
- **Vertical divider** (`|`)
- Clear Filters button - removes ALL filters
- Save View button - saves current filter state

---

## Component Hierarchy

```
FilterHeader
├─ [No Filters]
│  └─ filter-header-actions
│     ├─ Filter button + badge
│     └─ Display button
│
└─ [Filters Applied]
   └─ active-filters-bar
      ├─ SurfacedFilter (left)
      │  └─ Multiple filter chips
      │     └─ [Label: Value ⨯]
      │
      └─ filter-actions-right (right)
         ├─ Display button
         ├─ Divider
         ├─ Clear Filters button
         └─ Save View button
```

---

## CSS Classes

### Container Classes
- `.filter-header` - Main container
- `.filter-header-actions` - Normal header layout (no filters)
- `.active-filters-bar` - Applied filters layout (has filters)
- `.filter-actions-right` - Right-side button group

### SurfacedFilter Classes
- `.surfaced-filter` - Filter component wrapper
- `.surfaced-filter-chips` - Flex container for chips
- `.surfaced-filter-chip` - Individual filter chip
- `.surfaced-filter-chip-label` - Text inside chip
- `.surfaced-filter-chip-remove` - Remove button (⨯)

---

## Behavior Flow

### 1. Initial State (No Filters)
```
User sees: [Filter] [Display]
           └─ badge shows count if filters exist
```

### 2. User Applies Filter
```
Layout switches to:
[Filter Chips...]        [Display] | [Clear] [Save]
└─ Shows applied filters  └─ Actions grouped on right
```

### 3. User Removes Individual Filter
```
Click ⨯ on chip → filter removed → chip disappears
If last chip removed → switch back to layout 1
```

### 4. User Clicks "Clear Filters"
```
All filters removed → switch back to layout 1
```

---

## Spacing & Alignment

### active-filters-bar
```css
display: flex;
justify-content: space-between;  /* Left vs Right */
gap: 16px;                        /* Space between */
padding: 8px 12px;
```

### filter-actions-right
```css
display: flex;
gap: 8px;           /* Tight spacing between buttons */
flex-shrink: 0;     /* Don't compress on small screens */
```

### SurfacedFilter Chips
```css
gap: 8px;           /* Space between chips */
padding: 4px 8px 4px 12px;  /* Chip internal padding */
```

---

## Responsive Behavior

- **Left side** (SurfacedFilter): `flex: 1` - can grow and wrap chips
- **Right side** (actions): `flex-shrink: 0` - stays fixed width
- Chips wrap to multiple lines if needed
- Button group stays on one line

---

## Key Improvements

| Before | After |
|--------|-------|
| Chips inline with "Clear All" text button | SurfacedFilter component (reusable) |
| No clear separation of actions | Divider separates Display from actions |
| Single "Clear All" button | Clear Filters + Save View buttons |
| Mixed layout always visible | Two distinct layouts based on state |

---

## Usage Example

```javascript
// FilterHeader automatically handles layout switching
const FilterHeader = () => {
  const filtersApplied = hasActiveFilters();
  
  return (
    <div className="filter-header">
      {!filtersApplied ? (
        // Layout 1: Normal header
      ) : (
        // Layout 2: Applied filters bar
      )}
    </div>
  );
};
```

---

**File**: `src/components/FilterHeader.jsx`  
**Styling**: `src/styles/FilterHeader.css`  
**New Component**: `src/components/SurfacedFilter.jsx`

