# Today-Only Default View - Data Behavior

## Overview

Updated the appointments table to show **ONLY today's appointments by default**, while keeping all 3 days of data in memory for future filtering.

**Zero UI changes** - This is purely a data-level behavior change.

---

## Changes Made

### 1. Mock Data Generation (3 Days)

**File**: `src/components/AppointmentsTable.jsx`

Mock data now includes appointments for:
- **Today** (dayOffset: 0)
- **Tomorrow** (dayOffset: 1)
- **Day After Tomorrow** (dayOffset: 2)

Each appointment has a `date` field in ISO format (YYYY-MM-DD):

```javascript
// Generate appointments for today and next 2 days (3 days total)
for (let dayOffset = 0; dayOffset < 3; dayOffset++) {
  const appointmentDate = dayjs().add(dayOffset, 'day');
  
  // ... generate appointments for each time slot
  appointments.push({
    id: id++,
    time,
    date: appointmentDate.format('YYYY-MM-DD'), // Store date for filtering
    patient: patientName,
    // ... other fields
  });
}
```

**Data Count**:
- ~40-80 appointments for today
- ~40-80 appointments for tomorrow
- ~40-80 appointments for day after tomorrow
- **Total in memory**: ~120-240 appointments

### 2. Default Filter (Today Only)

**Updated**: `filteredAppointments` useMemo hook

Added automatic date filtering that:
- Shows ONLY today's appointments by default
- Keeps tomorrow and day after in memory (not visible)
- Allows explicit date filters to override this behavior

```javascript
const filteredAppointments = useMemo(() => {
  const today = dayjs().format('YYYY-MM-DD');
  
  return appointments.filter(appointment => {
    // DEFAULT FILTER: Show only today's appointments unless date filter is explicitly set
    if (!filters.dateTimeRange) {
      // No explicit date filter, so show only today
      if (appointment.date !== today) {
        return false;
      }
    }
    
    // ... other filter logic
  });
}, [appointments, filters]);
```

**Logic**:
1. If NO date filter is applied → show only `appointment.date === today`
2. If date filter IS applied → use that filter instead (can show any dates)

---

## Behavior

### On Page Load

**Visible**: 
- ✅ Today's appointments only (~40-80 rows)
- ✅ Time groups for today's hours
- ✅ "Check-in Today" tab shows accurate count

**Hidden (in memory)**:
- Tomorrow's appointments (~40-80 rows)
- Day after tomorrow's appointments (~40-80 rows)

### When Date Filter Applied

User applies date/time range filter:
- Override default "today only" filter
- Show appointments in the selected date range
- Can span multiple days if filter range includes them

### When Date Filter Cleared

- Revert to default behavior
- Show only today's appointments again

---

## UI Impact

**Zero visual changes**:
- ❌ No new UI elements
- ❌ No layout changes
- ❌ No new labels or indicators
- ❌ No styling updates
- ✅ Table looks exactly the same
- ✅ "Check-in Today" tab remains accurate
- ✅ Time grouping remains the same

The change is **invisible** to the user - it just feels like the natural default state.

---

## Code Changes Summary

### Modified Functions

1. **`generateAppointments()`**
   - Added loop: `for (let dayOffset = 0; dayOffset < 3; dayOffset++)`
   - Added `date` field to each appointment
   - Now generates 3x more appointments (3 days)

2. **`filteredAppointments` (useMemo)**
   - Added default filter: `if (!filters.dateTimeRange) { check today }`
   - Updated explicit date filter to use `appointment.date`
   - Keeps future appointments in memory but filtered out

### Unchanged

- ✅ `generateTimeGroups()` - unchanged
- ✅ `filteredTimeGroups` - unchanged
- ✅ Rendering logic - unchanged
- ✅ All UI components - unchanged
- ✅ All styling - unchanged

---

## Acceptance Criteria

1. ✅ On load, all visible rows are from today
2. ✅ Mock data contains appointments for next 2 days
3. ✅ UI looks 100% identical to before
4. ✅ No visual indicator of filtering
5. ✅ "Check-in Today" count is accurate
6. ✅ Date filter can override default behavior
7. ✅ Future appointments remain in memory for filtering

---

## Testing

**Verify Default Behavior**:
1. Load page → all appointments are today
2. Check time groups → only today's hours shown
3. Count appointments → ~40-80 rows (not ~120-240)

**Verify Date Filter Override**:
1. Apply date range filter spanning 2 days
2. See appointments from both days
3. Clear filter → back to today only

**Verify Data in Memory**:
1. Check console/React DevTools
2. `appointments` array has ~120-240 items (3 days)
3. `filteredAppointments` has ~40-80 items (today only)

---

## Technical Notes

### Date Normalization

All appointments use ISO date format (YYYY-MM-DD):
```javascript
const today = dayjs().format('YYYY-MM-DD');
const appointmentDate = dayjs().add(dayOffset, 'day').format('YYYY-MM-DD');
```

### Filter Priority

```
Default Filter (today only)
  ↓
User Date/Time Filter (if applied)
  ↓
Other Filters (patient, provider, etc.)
```

### Performance

- ✅ No performance impact
- ✅ Same number of visible rows (~40-80)
- ✅ Filtering happens in useMemo (memoized)
- ✅ Re-renders only when filters change

---

## Future Enhancements

This data structure now supports:
- "All Appointments" view (remove today filter)
- "Tomorrow Only" view
- Date range selection
- Calendar picker
- Week view
- Custom date filters

All future date features can leverage the 3-day dataset already in memory.

---

**Status**: ✅ Complete  
**Type**: Data behavior change  
**UI Changes**: None (0)  
**Default View**: Today's appointments only  
**Data in Memory**: Today + next 2 days
