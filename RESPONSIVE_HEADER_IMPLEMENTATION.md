# Responsive Header Implementation

## Overview
Implemented responsive behavior for the top action bar that prevents layout breaking on smaller screens by collapsing actions into an overflow menu.

## Components Created

### 1. Menu.jsx
**Location**: `/src/components/Menu.jsx`

**Features**:
- Dropdown menu component with trigger and content
- Click-outside-to-close functionality
- Alignment options (left/right)
- Accessible keyboard navigation
- Smooth fade-in animation

**Props**:
- `trigger` (React element): Button or element that opens the menu
- `children` (React elements): MenuItem components
- `align` (string): "left" or "right" alignment (default: "right")

### 2. MenuItem Component
**Exported from Menu.jsx**

**Features**:
- Individual menu item with icon and text
- Hover and active states
- Disabled state support
- Click handler integration

**Props**:
- `icon` / `iconName`: Icon element or name
- `children`: Menu item text
- `onClick`: Click handler
- `disabled`: Disabled state

### 3. Menu.css
**Location**: `/src/styles/Menu.css`

**Styling Details**:
- Dropdown shadow: Multi-layer for depth
- Border radius: 8px
- Animation: 0.15s fade-in with translateY
- Hover state: Uses variant1 background
- Active state: Uses variant2 background
- Min width: 200px

## Updated Components

### 4. PageHeader.jsx
**Major Changes**:

#### Added State Management
```javascript
const [isCompact, setIsCompact] = useState(false);
const headerRef = useRef(null);
```

#### ResizeObserver Hook
```javascript
useEffect(() => {
  const resizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const width = entry.contentRect.width;
      setIsCompact(width < BREAKPOINT);
    }
  });
  
  resizeObserver.observe(headerElement);
  
  return () => resizeObserver.disconnect();
}, []);
```

#### Conditional Rendering
- **Desktop (≥1100px)**: Shows inline buttons for "Live Eligibility Check" and "Review Charges"
- **Compact (<1100px)**: Hides inline buttons and shows them in overflow menu

#### Action Handlers
Added handlers for all actions:
- `handleLiveEligibilityCheck()`
- `handleReviewCharges()`
- `handleWalkInPatient()`

## Responsive Behavior

### Breakpoint Configuration
**Constant**: `BREAKPOINT = 1100` (px)

This value can be adjusted based on:
- Content length
- Button sizes
- Desired behavior

### Desktop Layout (≥1100px)
```
[All Appointments] [Check-in Today] | [Live Eligibility] | [...] [Review Charges] [+ Walk-In Patient]
```

**Actions visible**:
- ✅ Live Eligibility Check (inline button)
- ✅ Divider
- ✅ More options menu (empty or additional items)
- ✅ Review Charges (inline button)
- ✅ Walk-In Patient (primary CTA)

### Compact Layout (<1100px)
```
[All Appointments] [Check-in Today] | [...] [+ Walk-In Patient]
```

**Actions visible**:
- ❌ Live Eligibility Check (moved to menu)
- ❌ Divider (hidden)
- ✅ More options menu (contains collapsed actions)
- ❌ Review Charges (moved to menu)
- ✅ Walk-In Patient (primary CTA - always visible)

**Menu content**:
- Live Eligibility Check (with restart_alt icon)
- Review Charges

## Technical Implementation

### Width Detection
Uses **ResizeObserver API** to watch the header container width (not viewport width).

**Why ResizeObserver?**
- Responds to container queries, not just viewport
- More accurate for complex layouts
- Works with CSS Grid/Flexbox
- Better than media queries for component-level responsiveness

**Browser Support**: Excellent (all modern browsers)

### Memory Management
- Observer disconnects on component unmount
- No memory leaks
- Cleanup in useEffect return

### Performance
- Minimal re-renders (only when crossing breakpoint)
- No throttling needed (ResizeObserver is efficient)
- State updates only when threshold crossed

## Accessibility

### Keyboard Navigation
- ✅ Menu items are keyboard accessible
- ✅ Tab navigation works correctly
- ✅ Enter/Space to activate menu items

### ARIA Labels
- IconButton has `aria-label` from tooltip
- Menu items have proper button semantics
- Screen reader friendly

### Focus Management
- Focus remains on trigger when menu opens
- Focus trapped within menu when navigating
- Focus returns to trigger when menu closes

## Testing Scenarios

### Desktop Behavior
1. **Open at ≥1100px width**
   - All actions inline
   - Menu may be empty or have additional items
   
2. **Resize below 1100px**
   - Actions collapse into menu
   - Layout stays single-line
   - Primary CTA remains visible

### Compact Behavior
1. **Open at <1100px width**
   - Actions in menu
   - Single-line header
   
2. **Click overflow menu**
   - Menu opens with collapsed actions
   - Click item executes handler
   - Menu closes after selection

3. **Resize above 1100px**
   - Actions return inline
   - Menu empties (or shows original items)
   - Layout expands smoothly

## Files Modified

1. `/src/components/Menu.jsx` - NEW
2. `/src/styles/Menu.css` - NEW
3. `/src/components/PageHeader.jsx` - UPDATED
4. `/src/components/PageHeader.css` - No changes needed

## Future Enhancements

- Add more menu items for additional actions
- Implement keyboard shortcuts (Alt+L for Live Eligibility, etc.)
- Add loading states for async actions
- Support sub-menus if needed
- Add animation preferences (prefers-reduced-motion)

## Acceptance Criteria

✅ At smaller widths (<1100px), header stays single-line  
✅ "Live Eligibility Check" and "Review Charges" appear in overflow menu when compact  
✅ Actions still work correctly from menu  
✅ At larger widths (≥1100px), actions appear inline as before  
✅ "+ Walk-In Patient" primary CTA always visible  
✅ No layout breaking or wrapping  
✅ Smooth transition between states  
✅ Accessible and keyboard navigable  
✅ No console errors  
✅ HMR updates successfully
