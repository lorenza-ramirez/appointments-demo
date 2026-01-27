# Filter Bar - Visual Guide

## The Fix: One Bar vs Two Bars

### ❌ WRONG (Previous Implementation)

**No Filters Applied:**
```
┌──────────────────────────────────────────────────────┐
│  [🔍 Filter●1]              [⚙️ Display]            │  ← Row 1
└──────────────────────────────────────────────────────┘
```

**With Filters Applied:**
```
┌──────────────────────────────────────────────────────┐
│  [🔍 Filter●1]              [⚙️ Display]            │  ← Row 1
└──────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────┐
│  [Date & Time: 12/1-12/15 ⨯] [Provider ⨯]          │  ← Row 2
│                               [Clear All] →          │  (WRONG!)
└──────────────────────────────────────────────────────┘
```

**Problems:**
- ❌ TWO separate bars/rows
- ❌ Red badge stays on Filter button
- ❌ Separate "active-filters-bar" component
- ❌ Does not match design

---

### ✅ CORRECT (New Implementation)

**No Filters Applied:**
```
┌────────────────────────────────────────────────────────────┐
│  [🔍 Filter]                        [⚙️ Display]          │
└────────────────────────────────────────────────────────────┘
```

**With Filters Applied:**
```
┌────────────────────────────────────────────────────────────┐
│  [🔍 Filter] [Date & Time│is│Today ⨯]                     │
│                                                             │
│         [⚙️ Display] │ [Clear] [Save View]                │
└────────────────────────────────────────────────────────────┘
```

**Benefits:**
- ✅ ONE bar always (expands inline)
- ✅ No badge when filters applied
- ✅ Chips appear inline next to Filter button
- ✅ Clean separation: Display | Clear | Save View
- ✅ Matches design spec

---

## Component Layout

### HTML Structure

```html
<div class="filter-header">
  <div class="filter-header-bar">
    
    <!-- LEFT SIDE -->
    <div class="filter-header-left">
      <Button>Filter</Button>
      
      <!-- Chips appear inline when filters applied -->
      <div class="filter-chips-container">
        <FilterChip label="Date & Time" operator="is" value="Today" />
        <FilterChip label="Provider" operator="is" value="Dr. Smith" />
      </div>
    </div>
    
    <!-- RIGHT SIDE -->
    <div class="filter-header-right">
      <Button>Display</Button>
      
      <!-- These appear when filters applied -->
      <Divider orientation="vertical" />
      <button class="filter-text-button">Clear</button>
      <Button>Save View</Button>
    </div>
    
  </div>
</div>
```

### CSS Layout

```
┌─────────────────────────────────────────────────────────┐
│ .filter-header-bar                                      │
│  display: flex                                          │
│  justify-content: space-between                         │
│                                                          │
│  ┌───────────────────────┐    ┌─────────────────────┐  │
│  │ .filter-header-left   │    │ .filter-header-right│  │
│  │ flex: 1               │    │ flex-shrink: 0      │  │
│  │ (can grow)            │    │ (stays fixed)       │  │
│  │                       │    │                     │  │
│  │ [Filter] [Chips...]   │    │ [Display][Clear][Save]│
│  └───────────────────────┘    └─────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## FilterChip Component

### Visual Design

```
┌──────────────────────────────┐
│  Date & Time │ is │ Today  ⨯ │
│  └─ label ──┘ └op┘ └value┘│ │
│                           │ │
│                    remove─┘ │
└──────────────────────────────┘
```

### Props

```jsx
<FilterChip
  label="Date and Time"      // Filter name
  operator="is"              // Comparison operator
  value="12/1 - 12/15"      // Filter value
  onRemove={() => {}}        // Remove handler
/>
```

### Styling

```css
.filter-chip {
  display: inline-flex;
  gap: 4px;
  padding: 4px 4px 4px 12px;
  border-radius: pill;
  background: white;
  border: 1px solid gray;
}

.filter-chip-label {
  font-weight: medium;      /* "Date and Time" */
}

.filter-chip-operator {
  font-weight: regular;     /* "is" */
  color: secondary;
}

.filter-chip-value {
  font-weight: medium;      /* "Today" */
}

.filter-chip-remove {
  /* X button */
  width: 24px;
  height: 24px;
  border-radius: 50%;
}
```

---

## Interaction Flow

### 1. Apply First Filter

```
Before:  [Filter]                       [Display]

Action:  User applies "Date & Time" filter

After:   [Filter] [Date & Time│is│Today ⨯]    [Display] │ [Clear] [Save View]
         └─ Chip appears inline ────────┘      └─ Buttons appear ────────────┘
```

### 2. Apply Second Filter

```
Before:  [Filter] [Date & Time│is│Today ⨯]    [Display] │ [Clear] [Save View]

Action:  User applies "Provider" filter

After:   [Filter] [Date & Time ⨯] [Provider ⨯]    [Display] │ [Clear] [Save View]
         └─ Multiple chips wrap if needed ──────┘
```

### 3. Remove Individual Filter

```
Before:  [Filter] [Date & Time ⨯] [Provider ⨯]    [Display] │ [Clear] [Save View]

Action:  User clicks ⨯ on "Date & Time"

After:   [Filter] [Provider ⨯]                     [Display] │ [Clear] [Save View]
         └─ One chip removed ───────────────────┘
```

### 4. Clear All Filters

```
Before:  [Filter] [Provider ⨯]                [Display] │ [Clear] [Save View]

Action:  User clicks "Clear"

After:   [Filter]                              [Display]
         └─ All chips removed ─────────────────┘  └─ Buttons hidden ──────┘
```

---

## Responsive Behavior

### Desktop (Plenty of Space)

```
[Filter] [Chip1] [Chip2] [Chip3] [Chip4]    [Display] │ [Clear] [Save]
└───────── All chips on one line ───────────┘
```

### Tablet (Medium Space)

```
[Filter] [Chip1] [Chip2] [Chip3]
         [Chip4] [Chip5]                    [Display] │ [Clear] [Save]
└─ Chips wrap to multiple lines ─────┘
```

### Mobile (Narrow Space)

```
[Filter]
[Chip1] [Chip2]
[Chip3]
                                            [Display]
                                            │ [Clear]
                                            [Save]
```

The layout uses flexbox with wrapping:
```css
.filter-chips-container {
  flex-wrap: wrap;  /* Chips wrap to new lines */
}

.filter-header-right {
  flex-shrink: 0;   /* Buttons don't compress */
}
```

---

## State Management

### Context Hook

```javascript
const {
  toggleFlyout,        // Open/close filter flyout
  isFlyoutOpen,        // Is flyout open?
  hasActiveFilters,    // Are any filters applied?
  filters,             // All filter values
  clearFilter,         // Remove one filter
  clearAllFilters,     // Remove all filters
} = useFilters();
```

### Filter State

```javascript
filters = {
  dateTimeRange: { start: '...', end: '...' },  // Applied
  provider: 'Dr. Smith',                         // Applied
  patient: null,                                 // Not applied
  facility: null,                                // Not applied
  // ... etc
}
```

### Applied Filters Array

```javascript
const getAppliedFilters = () => {
  return Object.entries(filters)
    .filter(([_, value]) => value !== null)
    .map(([key, value]) => ({
      key,
      label: FILTER_LABELS[key],
      value
    }));
};

// Returns:
[
  { key: 'dateTimeRange', label: 'Date and Time', value: {...} },
  { key: 'provider', label: 'Provider', value: 'Dr. Smith' }
]
```

---

## Key Differences Summary

| Aspect | Before (Wrong) | After (Correct) |
|--------|----------------|-----------------|
| **Layout** | Two separate bars | One bar |
| **Badge** | Shows on Filter | Hidden when applied |
| **Chips** | Separate row below | Inline next to Filter |
| **Structure** | Conditional render 2 layouts | One layout, conditional content |
| **CSS** | `.active-filters-bar` | `.filter-header-bar` |
| **Component** | `SurfacedFilter` | `FilterChip` (multiple) |
| **Clear button** | "Clear All" on right | "Clear" with divider |

---

## Files Reference

### Components
- `src/components/FilterHeader.jsx` - Main bar component
- `src/components/FilterChip.jsx` - Individual chip
- `src/components/FilterFlyout.jsx` - Filter selection panel

### Styles
- `src/styles/FilterHeader.css` - Bar layout
- `src/styles/FilterChip.css` - Chip styling

### Context
- `src/contexts/FiltersContext.jsx` - Filter state management

---

**Status**: ✅ Correctly Implemented
**Design Match**: ✅ Yes
**Single Bar**: ✅ Yes
**No Badge When Applied**: ✅ Yes
