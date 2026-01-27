# Filter System Testing Guide

## Quick Start

The filtering system is now live at **http://localhost:3001/**

## How to Test

### 1. Opening the Filter Flyout

**Steps:**
1. Look for the "Filter" button in the header (below the page title)
2. Click the "Filter" button
3. **Expected**: A 320px wide flyout slides in from the left side

**Verify:**
- ✅ Flyout appears below the header
- ✅ Flyout overlays the table (doesn't push it)
- ✅ Flyout has a white background with subtle shadow
- ✅ Search input is at the top
- ✅ List of 18 filter categories appears below

### 2. Searching Filter Categories

**Steps:**
1. With the flyout open, type "date" in the search input
2. **Expected**: Only "Date and Time" category appears
3. Click the X button in the search input
4. **Expected**: Full list of categories returns

**Verify:**
- ✅ Search filters categories by name (substring match)
- ✅ X button clears search
- ✅ No results message appears if no matches

### 3. Navigating to a Filter Detail View

**Steps:**
1. Click on "Date and Time" in the category list
2. **Expected**: View transitions to the Date and Time filter detail
3. Look for the back button at the top

**Verify:**
- ✅ Detail view replaces category list
- ✅ "← All Filters" back button appears
- ✅ "Date and Time" title displays
- ✅ Selected range display shows at top
- ✅ Date/Time toggle buttons appear
- ✅ Calendar is visible by default

### 4. Selecting a Date Range

**Steps:**
1. In the Date view, click on a date in the calendar (e.g., today)
2. **Expected**: That date is highlighted as the start date
3. Click on a later date (e.g., 3 days from now)
4. **Expected**: Both dates are highlighted, with the range between them shaded

**Verify:**
- ✅ First click sets start date (dark blue)
- ✅ Second click sets end date (dark blue)
- ✅ Dates in between are highlighted (light blue)
- ✅ Selected range updates at top
- ✅ Can navigate months with chevron buttons

### 5. Setting Time Range

**Steps:**
1. Click the "Time" toggle button
2. **Expected**: Time picker appears with hour/minute/period columns
3. Select a start time (e.g., 8:00 AM)
4. Click "Set End Time" button
5. Select an end time (e.g., 12:00 PM)

**Verify:**
- ✅ Time toggle becomes active
- ✅ Three columns (Hour, Minute, Period) display
- ✅ Selected values are highlighted
- ✅ Selected range updates at top with full date/time
- ✅ Apply button appears

### 6. Applying the Filter

**Steps:**
1. Click "Apply Filter" button at the bottom
2. **Expected**: Table updates to show only appointments in the selected time range

**Verify:**
- ✅ Table rows filter to show only matching appointments
- ✅ Time groups recalculate counts
- ✅ Empty time slots disappear
- ✅ Flyout remains open
- ✅ Red badge appears on Filter button with "1"

### 7. Viewing Active Filters

**Steps:**
1. Click "← All Filters" to return to category list
2. Look at the "Date and Time" row

**Verify:**
- ✅ Blue dot appears next to "Date and Time" indicating it's active
- ✅ "Clear All" button appears above the category list
- ✅ Filter button in header shows red badge with "1"

### 8. Clearing a Specific Filter

**Steps:**
1. Click back into "Date and Time" detail view
2. Scroll to bottom and click "Clear" button
3. **Expected**: Filter is removed, table shows all appointments again

**Verify:**
- ✅ Filter is cleared
- ✅ Table returns to showing all appointments
- ✅ Badge disappears from Filter button
- ✅ Blue dot disappears from category

### 9. Clearing All Filters

**Steps:**
1. Apply a filter again (Date and Time)
2. Return to category list
3. Click "Clear All" button
4. **Expected**: All filters cleared

**Verify:**
- ✅ All active indicators disappear
- ✅ Table shows all appointments
- ✅ Badge disappears from Filter button
- ✅ "Clear All" button disappears

### 10. Closing the Flyout

**Try each method:**

**Method A: Click Outside**
1. Click anywhere on the table or outside the flyout
2. **Expected**: Flyout closes

**Method B: ESC Key**
1. Open flyout and press ESC
2. **Expected**: Flyout closes
3. If in detail view, first ESC goes back to list, second ESC closes

**Method C: Toggle Button**
1. Click the "Filter" button again
2. **Expected**: Flyout closes

**Verify:**
- ✅ All three methods work
- ✅ Filters persist after closing
- ✅ Badge remains if filters are active
- ✅ Table stays filtered

### 11. Testing Other Categories (Placeholder)

**Steps:**
1. Click on any category other than "Date and Time" (e.g., "Patient")
2. **Expected**: Detail view shows placeholder message

**Verify:**
- ✅ Navigation works
- ✅ Back button works
- ✅ Clear button exists (but no actual filter to clear yet)
- ✅ Placeholder text explains feature is not yet implemented

## Visual Check

### Flyout Positioning
- Flyout should be 320px wide
- Left edge should be 16px from viewport edge
- Top should align below the filter header (144px from top)
- Should extend to bottom of viewport

### Styling
- Background: White
- Border: 1px light gray
- Shadow: Subtle drop shadow
- Typography: Satoshi font
- Icons: Material Symbols (outlined)
- Colors match design tokens

### Responsiveness
- Flyout should overlay table, not push it
- Pinned collect column should remain visible
- Horizontal scroll should still work
- No layout shifts when opening/closing

## Edge Cases to Test

### Empty Results
1. Apply a date/time filter that excludes all appointments
2. **Expected**: Table shows no rows, time groups disappear

### Quick Actions
1. Open flyout → select category → apply filter → close → reopen
2. **Expected**: State persists, active filters still visible

### Multiple Opens/Closes
1. Rapidly click Filter button multiple times
2. **Expected**: Flyout toggles smoothly, no glitches

### Search While in Detail View
1. Go to detail view
2. Go back to list
3. Search should still work normally

## Performance Check

- Filtering should be instant (no lag)
- Scrolling should be smooth
- Date picker should respond immediately
- No console errors
- No memory leaks

## Accessibility (Basic Check)

- Tab through flyout elements (should be logical order)
- ESC key works to close
- Click targets are large enough
- Contrast is sufficient for text

## Known Limitations (Not Bugs)

1. **Only Date and Time filter is functional**: Other filters show placeholders
2. **Date filtering limitation**: Compares times within a single day (today)
3. **No persistence**: Filters reset on page reload
4. **Desktop optimized**: Mobile responsive view not yet implemented

## Report Issues

If you find any issues, note:
- What you were doing
- What you expected
- What actually happened
- Browser/OS
- Console errors (if any)

## Success Criteria

✅ All basic interactions work smoothly
✅ No console errors
✅ Visual design matches specs
✅ Filter logic works correctly
✅ Performance is good
✅ State management is solid

Happy testing! 🎉
