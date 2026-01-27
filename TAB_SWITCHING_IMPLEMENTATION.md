# Tab Switching Implementation - All Appointments vs Check-in Today

## Overview

Implemented interactive tab switching between "All Appointments" and "Check-in Today" views.

---

## Changes Made

### 1. Added View State to FiltersContext

**File**: `src/contexts/FiltersContext.jsx`

Added `activeView` state to track which tab is selected:

```javascript
const [activeView, setActiveView] = useState('today'); // 'all' or 'today'

// Exposed in context value
const value = {
  // ... existing
  activeView,
  setActiveView,
};
```

**States**:
- `'today'` - Default, shows only today's appointments
- `'all'` - Shows all appointments (today + next 2 days)

---

### 2. Made Tabs Interactive

**File**: `src/components/PageHeader.jsx`

**Before**: Static tabs with hardcoded active state

**After**: Clickable tabs that update the view

```javascript
const { activeView, setActiveView } = useFilters();

// Tab 1: All Appointments
<div 
  className={`tab-item ${activeView === 'all' ? 'tab-active' : ''}`}
  onClick={() => setActiveView('all')}
  style={{ cursor: 'pointer' }}
>
  <span className={`tab-text ${activeView === 'all' ? '' : 'tab-inactive'}`}>
    All Appointments ({allAppointmentsCount})
  </span>
</div>

// Tab 2: Check-in Today
<div 
  className={`tab-item ${activeView === 'today' ? 'tab-active' : ''}`}
  onClick={() => setActiveView('today')}
  style={{ cursor: 'pointer' }}
>
  <span className={`tab-text ${activeView === 'today' ? '' : 'tab-inactive'}`}>
    Check-in Today ({todayAppointmentsCount})
  </span>
</div>
```

**Features**:
- ✅ Cursor pointer on hover
- ✅ Active/inactive styling
- ✅ Dynamic counts passed as props
- ✅ Click to switch views

---

### 3. Updated Filtering Logic

**File**: `src/components/AppointmentsTable.jsx`

Updated `filteredAppointments` to respect the active view:

```javascript
const { filters, activeView } = useFilters();

const filteredAppointments = useMemo(() => {
  const today = dayjs().format('YYYY-MM-DD');
  
  return appointments.filter(appointment => {
    // VIEW FILTER: Show based on active view (all vs today)
    if (activeView === 'today' && !filters.dateTimeRange) {
      // "Check-in Today" tab: show only today's appointments
      if (appointment.date !== today) {
        return false;
      }
    }
    // If activeView === 'all', show all dates by default
    
    // ... other filter logic
  });
}, [appointments, filters, activeView]);
```

---

### 4. Dynamic Counts

**Calculation**:
```javascript
// Count appointments for each view
const todayAppointmentsCount = useMemo(() => {
  const today = dayjs().format('YYYY-MM-DD');
  return appointments.filter(apt => apt.date === today).length;
}, [appointments]);

const allAppointmentsCount = appointments.length;
```

**Passed to PageHeader**:
```jsx
<PageHeader 
  allAppointmentsCount={allAppointmentsCount}
  todayAppointmentsCount={todayAppointmentsCount}
/>
```

---

## Behavior

### Default State (On Load)

```
┌─────────────────────────────────────────────────┐
│  All Appointments (240)  |  Check-in Today (80) │  ← Tab bar
│                                       ▲          │
│                                    Active        │
└─────────────────────────────────────────────────┘

Table shows: Today's 80 appointments
```

### Click "All Appointments" Tab

```
┌─────────────────────────────────────────────────┐
│  All Appointments (240)  |  Check-in Today (80) │
│          ▲                                       │
│       Active                                     │
└─────────────────────────────────────────────────┘

Table shows: All 240 appointments (today + next 2 days)
```

### Click "Check-in Today" Tab

```
┌─────────────────────────────────────────────────┐
│  All Appointments (240)  |  Check-in Today (80) │
│                                       ▲          │
│                                    Active        │
└─────────────────────────────────────────────────┘

Table shows: Today's 80 appointments only
```

---

## View + Filter Interaction

### Scenario 1: Today Tab + No Date Filter
- Shows: Only today's appointments
- Count: ~80 rows

### Scenario 2: All Tab + No Date Filter
- Shows: All appointments (3 days)
- Count: ~240 rows

### Scenario 3: Today Tab + Date Filter Applied
- Date filter **overrides** the tab
- Shows: Appointments in the filtered date range
- Count: Based on filter

### Scenario 4: All Tab + Date Filter Applied
- Date filter applies on top of "all" view
- Shows: Appointments in the filtered date range
- Count: Based on filter

**Filter Priority**:
```
User Date Filter (if applied)
  ↓ overrides
Active Tab View (all vs today)
  ↓ overrides
Default (today only)
```

---

## UI Elements

### Tab States

**Active Tab**:
```css
.tab-active {
  /* Highlighted styling */
}

.tab-text {
  /* Bold, primary color */
}
```

**Inactive Tab**:
```css
.tab-inactive {
  /* Muted styling */
  cursor: pointer;
}
```

### Counts

Both counts are dynamic:
- **All Appointments**: Total count from all 3 days
- **Check-in Today**: Count from today only

---

## Data Flow

```
User clicks tab
  ↓
setActiveView('all' or 'today')
  ↓
filteredAppointments useMemo re-runs
  ↓
Filters appointments by view
  ↓
filteredTimeGroups re-runs
  ↓
Table re-renders with new data
```

---

## Files Changed

### Modified:
1. ✅ `src/contexts/FiltersContext.jsx` - Added `activeView` state
2. ✅ `src/components/PageHeader.jsx` - Made tabs clickable, dynamic counts
3. ✅ `src/components/AppointmentsTable.jsx` - Updated filtering logic, calculate counts

### Documentation:
4. ✅ `TAB_SWITCHING_IMPLEMENTATION.md` - This file

---

## Acceptance Criteria

1. ✅ Default view shows "Check-in Today" tab active
2. ✅ Only today's appointments visible by default
3. ✅ Click "All Appointments" → shows all 3 days
4. ✅ Click "Check-in Today" → shows only today
5. ✅ Tab counts are accurate and dynamic
6. ✅ Active tab has correct styling
7. ✅ Inactive tabs are clickable
8. ✅ Date filters can override tab behavior

---

## Testing

The changes are live via HMR at `http://localhost:3000`!

**Test Flow**:
1. Load page → "Check-in Today" tab active → see ~80 appointments
2. Click "All Appointments" → tab becomes active → see ~240 appointments
3. Click "Check-in Today" → tab becomes active → see ~80 appointments again
4. Apply date filter → overrides tab selection
5. Clear date filter → reverts to tab selection behavior

---

## Example Counts

**Mock Data (3 days)**:
- Today: ~80 appointments
- Tomorrow: ~80 appointments
- Day after: ~80 appointments
- **Total**: ~240 appointments

**Tab Display**:
- "All Appointments (240)" - shows all
- "Check-in Today (80)" - shows today only

---

## Future Enhancements

This tab system can be extended to support:
- "Check-in Tomorrow" view
- "This Week" view
- "Past Appointments" view
- Custom date range views
- Saved views (from "Save View" button)

The architecture is now in place to support any view/filter combination!

---

**Status**: ✅ Complete  
**Type**: Interactive tab switching  
**Default**: Check-in Today (80 appointments)  
**All View**: Shows all 3 days (240 appointments)  
**Date**: 2026-01-27
