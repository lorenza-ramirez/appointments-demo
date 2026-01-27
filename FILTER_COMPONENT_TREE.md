# Filter System Component Tree

## Visual Architecture

```
App.jsx
└── FiltersProvider (Context)
    └── <div> (minHeight: 100vh)
        └── AppointmentsTableContent
            ├── PageHeader
            ├── FilterHeader
            │   └── .filter-header-actions
            │       ├── .filter-button-wrapper
            │       │   ├── Button (Filter)
            │       │   │   ├── Icon (filter_list)
            │       │   │   └── "Filter"
            │       │   └── .filter-badge (if active)
            │       │       └── {count}
            │       └── Button (Display)
            │           ├── Icon (tune)
            │           └── "Display"
            │
            ├── FilterFlyout
            │   └── .filter-flyout-overlay
            │       └── .filter-flyout (320px)
            │           ├── FilterCategoryList (if !selectedCategory)
            │           │   ├── .filter-search-container
            │           │   │   └── .filter-search-input-wrapper
            │           │   │       ├── Icon (search)
            │           │   │       ├── <input> (search)
            │           │   │       └── IconButton (close)
            │           │   ├── .filter-clear-all-container (if hasActiveFilters)
            │           │   │   └── Button (Clear All)
            │           │   └── .filter-category-items
            │           │       └── .filter-category-item × 18
            │           │           ├── .filter-category-label
            │           │           └── .filter-category-right
            │           │               ├── .filter-active-indicator (if active)
            │           │               └── Icon (chevron_right)
            │           │
            │           └── FilterDetailView (if selectedCategory)
            │               ├── .filter-detail-header
            │               │   └── .filter-back-button
            │               │       ├── Icon (chevron_left)
            │               │       └── "All Filters"
            │               ├── .filter-detail-title
            │               │   └── <h3> {category.label}
            │               ├── .filter-detail-content
            │               │   └── [Specific Filter Component]
            │               │       └── DateTimeRangeFilter (for dateTimeRange)
            │               │           ├── .datetime-selected-range
            │               │           │   └── <p> {formatted range}
            │               │           ├── .datetime-view-toggle
            │               │           │   ├── Button (Date)
            │               │           │   │   ├── Icon (calendar_today)
            │               │           │   │   └── "Date"
            │               │           │   └── Button (Time)
            │               │           │       ├── Icon (schedule)
            │               │           │       └── "Time"
            │               │           ├── [Date View]
            │               │           │   └── .datetime-calendar-container
            │               │           │       ├── .datetime-calendar-header
            │               │           │       │   ├── Button (chevron_left)
            │               │           │       │   ├── .datetime-month-year
            │               │           │       │   └── Button (chevron_right)
            │               │           │       └── .datetime-calendar
            │               │           │           ├── .datetime-weekdays
            │               │           │           │   └── .datetime-weekday × 7
            │               │           │           └── .datetime-days
            │               │           │               └── Button.datetime-day × 35-42
            │               │           ├── [Time View]
            │               │           │   └── .datetime-time-selector
            │               │           │       ├── .datetime-time-header
            │               │           │       ├── .datetime-time-picker
            │               │           │       │   ├── .datetime-time-column (Hour)
            │               │           │       │   │   ├── <label>
            │               │           │       │   │   └── .datetime-time-scroll
            │               │           │       │   │       └── Button × 12
            │               │           │       │   ├── .datetime-time-column (Minute)
            │               │           │       │   │   ├── <label>
            │               │           │       │   │   └── .datetime-time-scroll
            │               │           │       │   │       └── Button × 4
            │               │           │       │   └── .datetime-time-column (Period)
            │               │           │       │       ├── <label>
            │               │           │       │       └── .datetime-time-scroll
            │               │           │       │           └── Button × 2
            │               │           │       └── Button (Set End Time)
            │               │           └── .datetime-apply-container
            │               │               └── Button (Apply Filter)
            │               └── .filter-detail-footer
            │                   └── Button (Clear)
            │
            └── .table-shell
                └── .scroll-viewport
                    ├── .scrollable-content
                    │   ├── TableHeader
                    │   └── .table-body
                    │       └── .time-group × N (filtered)
                    │           ├── .time-group-header
                    │           └── TableRow × N (filtered)
                    └── PinnedCollectLayer (with filtered data)
```

## Data Flow

```
User Action → Component → Context → State Update → Re-render
```

### Example: Applying Date Filter

```
1. User clicks "Filter" button
   → FilterHeader.onClick()
   → toggleFlyout()
   → isFlyoutOpen = true

2. User clicks "Date and Time"
   → FilterCategoryList.onCategorySelect()
   → setSelectedCategory({ id: 'dateTimeRange', ... })

3. User selects dates
   → DateTimeRangeFilter (local state)
   → setTempStart(), setTempEnd()

4. User clicks "Apply Filter"
   → handleApply()
   → updateFilter('dateTimeRange', { start, end })
   → Context updates filters.dateTimeRange

5. Table re-filters
   → AppointmentsTable (useMemo triggered)
   → filteredAppointments recalculated
   → Table re-renders with filtered data

6. UI updates
   → Filter badge shows count
   → Blue dot appears on category
   → Table shows filtered rows
```

## State Management

### FiltersContext State

```javascript
{
  filters: {
    dateTimeRange: { start: Date, end: Date } | null,
    patient: string | null,
    provider: string | null,
    // ... 15 more filter keys
  },
  isFlyoutOpen: boolean,
  
  // Methods
  updateFilter(key, value),
  clearFilter(key),
  clearAllFilters(),
  hasActiveFilters(),
  getActiveFilterCount(),
  isFilterActive(key),
  toggleFlyout(),
  openFlyout(),
  closeFlyout()
}
```

### FilterFlyout Local State

```javascript
{
  selectedCategory: { id, label } | null,
  searchQuery: string
}
```

### DateTimeRangeFilter Local State

```javascript
{
  viewMode: 'date' | 'time',
  selectionStep: 'start' | 'end',
  tempStart: dayjs | null,
  tempEnd: dayjs | null,
  currentMonth: dayjs
}
```

## CSS Architecture

### File Structure
```
styles/
├── theme.css (Design tokens)
├── FilterHeader.css (Badge styling)
├── FilterFlyout.css (Flyout shell)
├── FilterCategoryList.css (Search + list)
├── FilterDetailView.css (Detail view)
└── DateTimeRangeFilter.css (Calendar + time picker)
```

### Key Classes

**Flyout:**
- `.filter-flyout-overlay` - Full-screen transparent overlay
- `.filter-flyout` - 320px container with shadow

**Category List:**
- `.filter-search-input-wrapper` - Search input container
- `.filter-category-item` - Each category row
- `.filter-active-indicator` - Blue dot for active filters
- `.filter-clear-all-button` - Clear all button

**Detail View:**
- `.filter-back-button` - Back to list
- `.filter-detail-content` - Scrollable content area
- `.filter-detail-footer` - Sticky footer with Clear

**Date/Time Filter:**
- `.datetime-view-toggle` - Date/Time toggle buttons
- `.datetime-calendar` - Calendar grid
- `.datetime-day` - Individual day button
- `.datetime-time-picker` - Time selection grid

## Event Handlers

### Click Events
- `Filter button` → toggleFlyout()
- `Outside flyout` → closeFlyout()
- `Category item` → onCategorySelect(category)
- `Back button` → onBack()
- `Calendar day` → handleDateSelect(date)
- `Time option` → handleTimeChange(type, hour, minute, period)
- `Apply button` → handleApply()
- `Clear button` → handleClear()
- `Clear All button` → clearAllFilters()

### Keyboard Events
- `ESC key` → Close flyout or go back
- `Tab` → Navigate through focusable elements

### Input Events
- `Search input` → onSearchChange(value)
- `Search clear (X)` → handleClearSearch()

## Rendering Conditions

```
FilterFlyout renders IF:
  → isFlyoutOpen === true

FilterCategoryList renders IF:
  → isFlyoutOpen === true
  → selectedCategory === null

FilterDetailView renders IF:
  → isFlyoutOpen === true
  → selectedCategory !== null

DateTimeRangeFilter renders IF:
  → FilterDetailView is rendered
  → category.id === 'dateTimeRange'

Apply button shows IF:
  → tempStart !== null
  → tempEnd !== null

Clear All button shows IF:
  → hasActiveFilters() === true

Filter badge shows IF:
  → getActiveFilterCount() > 0

Active indicator shows IF:
  → isFilterActive(category.id) === true
```

## Performance Optimizations

### useMemo
```javascript
// Only recalculate when appointments or filters change
const filteredAppointments = useMemo(() => {
  return appointments.filter(...)
}, [appointments, filters]);

const filteredTimeGroups = useMemo(() => {
  // ...
}, [filteredAppointments, timeGroups]);
```

### useEffect
```javascript
// Only add event listeners when flyout is open
useEffect(() => {
  if (!isFlyoutOpen) return;
  // Add listeners
  return () => {
    // Cleanup
  };
}, [isFlyoutOpen]);
```

## Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "dayjs": "^1.11.x"
}
```

## Icon Usage

```
filter_list - Filter button
tune - Display button
search - Search input
close - Clear search, close dialogs
chevron_left - Back button, prev month
chevron_right - Category drill-in, next month
calendar_today - Date view toggle
schedule - Time view toggle
```

---

**Note:** This tree represents the complete structure when all states are active. Not all elements render simultaneously.
