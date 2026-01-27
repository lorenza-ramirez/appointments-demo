# Adding New Filters - Developer Guide

## Overview

This guide explains how to add new filter types to the filtering system. The Date and Time filter serves as a reference implementation.

## Architecture Recap

The filtering system has three main parts:

1. **State Management** (`FiltersContext`) - Stores filter values
2. **UI Components** - Display and collect filter inputs
3. **Filter Logic** (`AppointmentsTable`) - Apply filters to data

## Step-by-Step: Adding a New Filter

### Step 1: Add Filter State

**File:** `src/contexts/FiltersContext.jsx`

Add your filter key to the initial state:

```javascript
const [filters, setFilters] = useState({
  // ... existing filters
  myNewFilter: null, // Add your filter here
});
```

And in `clearAllFilters()`:

```javascript
const clearAllFilters = () => {
  setFilters({
    // ... existing filters
    myNewFilter: null, // Add here too
  });
};
```

### Step 2: Ensure Category Exists

**File:** `src/components/FilterCategoryList.jsx`

Check that your filter category is in `FILTER_CATEGORIES` array:

```javascript
const FILTER_CATEGORIES = [
  // ... existing categories
  { id: 'myNewFilter', label: 'My New Filter' },
];
```

### Step 3: Create Filter Component

**File:** `src/components/MyNewFilter.jsx`

Create a new component for your filter UI:

```javascript
import React, { useState, useEffect } from 'react';
import { useFilters } from '../contexts/FiltersContext';
import Button from './Button';
import '../styles/MyNewFilter.css';

const MyNewFilter = () => {
  const { filters, updateFilter } = useFilters();
  const [localValue, setLocalValue] = useState(null);

  // Initialize from existing filter
  useEffect(() => {
    if (filters.myNewFilter) {
      setLocalValue(filters.myNewFilter);
    }
  }, []);

  const handleApply = () => {
    updateFilter('myNewFilter', localValue);
  };

  return (
    <div className="my-new-filter">
      {/* Your filter UI here */}
      
      <Button
        variant="primary"
        onClick={handleApply}
        className="my-new-filter-apply"
      >
        Apply Filter
      </Button>
    </div>
  );
};

export default MyNewFilter;
```

### Step 4: Add Filter to Detail View

**File:** `src/components/FilterDetailView.jsx`

Import and add your filter to the switch statement:

```javascript
import MyNewFilter from './MyNewFilter';

// In renderFilterContent():
const renderFilterContent = () => {
  switch (category.id) {
    case 'dateTimeRange':
      return <DateTimeRangeFilter />;
    
    case 'myNewFilter': // Add your case
      return <MyNewFilter />;
    
    default:
      return (
        <div className="filter-placeholder">
          <p>Filter controls for "{category.label}" will be implemented here.</p>
        </div>
      );
  }
};
```

### Step 5: Implement Filter Logic

**File:** `src/components/AppointmentsTable.jsx`

Add your filtering logic in the `filteredAppointments` useMemo:

```javascript
const filteredAppointments = useMemo(() => {
  return appointments.filter(appointment => {
    // ... existing filters
    
    // Add your filter logic
    if (filters.myNewFilter) {
      // Example: filter by patient name
      if (!appointment.patient.toLowerCase().includes(filters.myNewFilter.toLowerCase())) {
        return false;
      }
    }

    return true;
  });
}, [appointments, filters]);
```

### Step 6: Add Styles

**File:** `src/styles/MyNewFilter.css`

Create styles matching the design system:

```css
.my-new-filter {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.my-new-filter-apply {
  width: 100%;
}
```

### Step 7: Add Icons (if needed)

**File:** `src/data/icons.json`

Add any new icons:

```json
{
  "my_icon_name": {
    "name": "material_icon_name",
    "size": 20,
    "usage": ["Description of where it's used"]
  }
}
```

## Common Filter Patterns

### Text Input Filter

```javascript
const TextInputFilter = () => {
  const { filters, updateFilter } = useFilters();
  const [value, setValue] = useState('');

  const handleApply = () => {
    updateFilter('textFilter', value);
  };

  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter text..."
      />
      <Button onClick={handleApply}>Apply</Button>
    </div>
  );
};
```

**Filter Logic:**
```javascript
if (filters.textFilter) {
  if (!appointment.fieldName.toLowerCase().includes(filters.textFilter.toLowerCase())) {
    return false;
  }
}
```

### Multi-Select Filter

```javascript
const MultiSelectFilter = () => {
  const { filters, updateFilter } = useFilters();
  const [selected, setSelected] = useState([]);

  const options = ['Option 1', 'Option 2', 'Option 3'];

  const toggleOption = (option) => {
    setSelected(prev =>
      prev.includes(option)
        ? prev.filter(o => o !== option)
        : [...prev, option]
    );
  };

  const handleApply = () => {
    updateFilter('multiSelectFilter', selected);
  };

  return (
    <div>
      {options.map(option => (
        <div key={option} onClick={() => toggleOption(option)}>
          <Checkbox checked={selected.includes(option)} />
          <span>{option}</span>
        </div>
      ))}
      <Button onClick={handleApply}>Apply</Button>
    </div>
  );
};
```

**Filter Logic:**
```javascript
if (filters.multiSelectFilter && filters.multiSelectFilter.length > 0) {
  if (!filters.multiSelectFilter.includes(appointment.status)) {
    return false;
  }
}
```

### Toggle/Boolean Filter

```javascript
const ToggleFilter = () => {
  const { filters, updateFilter } = useFilters();
  const [enabled, setEnabled] = useState(false);

  const handleApply = () => {
    updateFilter('toggleFilter', enabled);
  };

  return (
    <div>
      <Checkbox
        checked={enabled}
        onChange={() => setEnabled(!enabled)}
      />
      <span>Enable this filter</span>
      <Button onClick={handleApply}>Apply</Button>
    </div>
  );
};
```

**Filter Logic:**
```javascript
if (filters.toggleFilter === true) {
  if (!appointment.someCondition) {
    return false;
  }
}
```

### Range Filter (Numbers)

```javascript
const RangeFilter = () => {
  const { filters, updateFilter } = useFilters();
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(100);

  const handleApply = () => {
    updateFilter('rangeFilter', { min, max });
  };

  return (
    <div>
      <input
        type="number"
        value={min}
        onChange={(e) => setMin(Number(e.target.value))}
        placeholder="Min"
      />
      <input
        type="number"
        value={max}
        onChange={(e) => setMax(Number(e.target.value))}
        placeholder="Max"
      />
      <Button onClick={handleApply}>Apply</Button>
    </div>
  );
};
```

**Filter Logic:**
```javascript
if (filters.rangeFilter) {
  const value = appointment.numericField;
  if (value < filters.rangeFilter.min || value > filters.rangeFilter.max) {
    return false;
  }
}
```

## Styling Guidelines

### Use Existing Design Tokens

```css
/* Colors */
--comp-tab-content-active: #1033ef;
--surface-base: #ffffff;
--shape-on-surface-outlines: #e6e6e6;

/* Typography */
--font-family-main: 'Satoshi', sans-serif;
--font-size-s: 14px;
--font-weight-medium: 500;

/* Spacing */
--spacing-m: 8px;
--spacing-l: 12px;
--spacing-xl: 16px;

/* Border Radius */
--radius-medium: 6px;
```

### Common Layout Pattern

```css
.my-filter {
  display: flex;
  flex-direction: column;
  gap: 16px; /* Use consistent spacing */
}

.my-filter-section {
  padding: 16px;
  background: var(--surface-neutral-lighter-variant1);
  border-radius: var(--radius-medium);
  border: 1px solid var(--shape-on-surface-outlines);
}

.my-filter-button {
  width: 100%;
  margin-top: 8px;
}
```

## Best Practices

### 1. Always Use Context

```javascript
// ✅ Good
const { filters, updateFilter } = useFilters();

// ❌ Bad - don't manage state locally
const [filterValue, setFilterValue] = useState();
```

### 2. Initialize from Existing Filter

```javascript
useEffect(() => {
  if (filters.myFilter) {
    setLocalValue(filters.myFilter);
  }
}, []);
```

### 3. Validate Before Applying

```javascript
const handleApply = () => {
  if (!localValue || localValue.length === 0) {
    return; // Don't apply empty filter
  }
  updateFilter('myFilter', localValue);
};
```

### 4. Use Memoization for Performance

```javascript
// In AppointmentsTable.jsx
const filteredAppointments = useMemo(() => {
  return appointments.filter(appointment => {
    // Filter logic here
  });
}, [appointments, filters]); // Only recompute when these change
```

### 5. Clear Button Should Work

The Clear button in `FilterDetailView` calls `clearFilter(category.id)`. Make sure your filter handles `null` values:

```javascript
if (filters.myFilter) {
  // Only apply if not null
}
```

## Testing Your Filter

### Checklist

- [ ] Filter appears in category list
- [ ] Clicking category shows detail view
- [ ] Back button returns to list
- [ ] UI renders correctly
- [ ] Apply button updates filter state
- [ ] Table filters correctly
- [ ] Active indicator appears (blue dot)
- [ ] Badge count increments
- [ ] Clear button removes filter
- [ ] Clear All removes filter
- [ ] Filter persists when closing/reopening flyout
- [ ] No console errors

### Common Issues

**Issue:** Filter doesn't appear in category list
- **Fix:** Add to `FILTER_CATEGORIES` in `FilterCategoryList.jsx`

**Issue:** Detail view shows placeholder
- **Fix:** Add case to `renderFilterContent()` in `FilterDetailView.jsx`

**Issue:** Table doesn't filter
- **Fix:** Add filter logic to `filteredAppointments` in `AppointmentsTable.jsx`

**Issue:** Active indicator doesn't show
- **Fix:** Ensure filter value is not `null` in context

**Issue:** Clear doesn't work
- **Fix:** Make sure filter key matches in all files

## Examples to Study

### Date and Time Filter (Complex)
- **Component:** `src/components/DateTimeRangeFilter.jsx`
- **Styles:** `src/styles/DateTimeRangeFilter.css`
- **Features:** Multi-view, calendar, time picker, range selection
- **Good for:** Understanding complex UI, state management

## Next Filters to Implement

Based on the design, these filters should be implemented next:

### High Priority
1. **Patient** - Search/autocomplete for patient names
2. **Provider** - Dropdown of providers
3. **Appointment Status** - Multi-select checkboxes

### Medium Priority
4. **Insurance (Primary/Secondary/Tertiary)** - Search with status
5. **Eligibility Status** - Multi-select
6. **Appointment Type** - Multi-select

### Lower Priority
7. **Unmapped Payer** - Boolean toggle or multi-select
8. **Facility** - Dropdown
9. **Missing Insurance** - Boolean toggle
10. **Missed Collections Only** - Boolean toggle
11. **Last Claim Denied** - Boolean toggle
12. **Remit Inaccurate** - Boolean toggle

### Simple
13. **Appointment ID** - Text input

## Questions?

Refer to:
- `FILTER_SYSTEM_IMPLEMENTATION.md` for architecture overview
- `FILTER_TESTING_GUIDE.md` for testing procedures
- `DateTimeRangeFilter.jsx` for a complete example

Happy coding! 🚀
