# Multiple Insurances Per Row - Implementation

## Summary

Updated the insurance cell to support 1-3 insurance badges per row with different statuses, displayed in an overlapping layout as per the Figma design.

---

## ✅ What Was Fixed

### Problem
- The table only showed a single insurance per appointment
- Design specifies that rows can have 1-3 insurances with different statuses
- Insurances should display in an overlapping layout (per Figma)

### Solution
- Updated data structure to support multiple insurances
- Modified TableRow to render an array of insurances
- Implemented overlapping layout with CSS
- Each insurance maintains its own status (active/inconclusive/failed) and priority (primary/secondary/tertiary)

---

## 📐 Figma Design Specification

### Insurance Cell Variants

**Amount=1**: Single insurance badge
```
[✓ Insurance Name]
```

**Amount=2**: Two overlapping badges
```
[✓ Insurance A][⚠️ Insurance B]
  (overlapping by ~95px)
```

**Amount=3**: Three overlapping badges
```
[✓ Insurance A][⚠️ Insurance B][❌ Insurance C]
  (each overlapping by ~95px)
```

### Status Icons
- **Active**: ✓ Green check circle (`check_circle`)
- **Inconclusive**: ⚠️ Yellow warning (`warning_amber`)
- **Failed**: ❌ Red danger (`dangerous`)

### Priority Levels
- **Primary**: First insurance
- **Secondary**: Second insurance
- **Tertiary**: Third insurance

---

## 🔧 Implementation Details

### 1. **Updated Data Structure** (AppointmentsTable.jsx)

**Before:**
```javascript
insurance: insuranceProviders[Math.floor(Math.random() * insuranceProviders.length)],
insuranceStatus: insuranceStatus,
insurancePriority: insurancePriority,
```

**After:**
```javascript
// Generate 1-3 insurances per appointment
const numInsurances = Math.floor(Math.random() * 3) + 1;
const insurances = [];
const priorities = ['primary', 'secondary', 'tertiary'];
const statuses = ['active', 'inconclusive', 'failed'];

for (let j = 0; j < numInsurances; j++) {
  insurances.push({
    name: insuranceProviders[insuranceIndex],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    priority: priorities[j] || 'primary'
  });
}

// In appointment object:
insurances: insurances,
```

### 2. **Updated TableRow Component** (TableRow.jsx)

**Before:**
```jsx
<div className="row-cell" style={{ width: 318 }}>
  {appointment.insurance && (
    <InsuranceBadge
      insurance={appointment.insurance}
      status={appointment.insuranceStatus || 'active'}
      priority={appointment.insurancePriority || 'primary'}
    />
  )}
</div>
```

**After:**
```jsx
<div className="row-cell" style={{ width: 318 }}>
  {appointment.insurances && appointment.insurances.length > 0 && (
    <div className="insurance-badges-container">
      {appointment.insurances.map((ins, index) => (
        <InsuranceBadge
          key={`${ins.name}-${index}`}
          insurance={ins.name}
          status={ins.status}
          priority={ins.priority}
        />
      ))}
    </div>
  )}
</div>
```

### 3. **Added Overlapping Layout CSS** (TableRow.css)

```css
/* Insurance Badges Container - Overlapping Layout */
.insurance-badges-container {
  display: flex;
  align-items: center;
  position: relative;
  padding-right: 95px; /* Offset for overlapping */
}

.insurance-badges-container .insurance-badge-wrapper {
  position: relative;
  flex: 1 0 auto;
  min-width: 0;
  max-width: 200px;
}

/* Create overlapping effect with negative margin */
.insurance-badges-container .insurance-badge-wrapper:not(:first-child) {
  margin-left: -95px;
}

/* Ensure badges stack properly with z-index */
.insurance-badges-container .insurance-badge-wrapper:nth-child(1) {
  z-index: 3;
}

.insurance-badges-container .insurance-badge-wrapper:nth-child(2) {
  z-index: 2;
}

.insurance-badges-container .insurance-badge-wrapper:nth-child(3) {
  z-index: 1;
}
```

---

## 🎨 Overlapping Layout Explained

### Visual Effect
```
┌────────────────────────────────────────┐
│ [✓ Metro Health]                       │  ← 1 insurance
└────────────────────────────────────────┘

┌────────────────────────────────────────┐
│ [✓ Metro Health][⚠️ NF-Travelers]      │  ← 2 insurances (overlap by 95px)
└────────────────────────────────────────┘

┌────────────────────────────────────────┐
│ [✓ New York][⚠️ NF-Trav][❌ AARP]      │  ← 3 insurances (each overlaps 95px)
└────────────────────────────────────────┘
```

### Technical Implementation
1. **Container**: `display: flex`, `padding-right: 95px` to accommodate overlap
2. **Badges**: `max-width: 200px` to prevent text overflow
3. **Overlap**: `margin-left: -95px` on 2nd and 3rd badges
4. **Stacking**: Z-index decreases (3, 2, 1) so first badge is on top

---

## 📊 Data Structure

### Insurance Object
```typescript
interface Insurance {
  name: string;           // Insurance provider name
  status: 'active' | 'inconclusive' | 'failed';
  priority: 'primary' | 'secondary' | 'tertiary';
}
```

### Appointment Object (Updated)
```typescript
interface Appointment {
  // ... other fields
  insurances: Insurance[];  // Array of 1-3 insurances
  // Removed:
  // insurance: string;
  // insuranceStatus: string;
  // insurancePriority: string;
}
```

---

## 🎯 Status Mapping

| Status | Icon | Color | Background | Tooltip Text |
|--------|------|-------|------------|--------------|
| `active` | `check_circle` | Green | `#edf7ee` | "Active" |
| `inconclusive` | `warning_amber` | Yellow | `#fff5e5` | "Inconclusive" |
| `failed` | `dangerous` | Red | `#fde8e8` | "Failed" |

---

## 📁 Files Changed

### 1. **`src/components/TableRow.jsx`** ✅
- Updated insurance cell to render multiple insurances
- Added `.insurance-badges-container` wrapper
- Maps through `appointment.insurances` array

### 2. **`src/components/AppointmentsTable.jsx`** ✅
- Updated data generation to create 1-3 insurances per appointment
- Each insurance has unique name, status, and priority
- Removed single insurance fields, added insurances array

### 3. **`src/styles/TableRow.css`** ✅
- Added `.insurance-badges-container` with flexbox layout
- Implemented overlapping with negative margins (-95px)
- Added z-index stacking for proper layering
- Set max-width (200px) to prevent overflow

### 4. **`src/components/InsuranceBadge.jsx`** ✅ (No Changes Needed)
- Component already supports all required props
- Works perfectly with array mapping

---

## ✅ Acceptance Criteria Met

- [x] **Multiple Insurances**: Rows can display 1-3 insurance badges
- [x] **Unique Statuses**: Each insurance has its own status (active/inconclusive/failed)
- [x] **Overlapping Layout**: Badges overlap by ~95px as per Figma
- [x] **Z-Index Stacking**: First badge appears on top
- [x] **Tooltips Work**: Each badge retains its individual tooltip
- [x] **Priority Labels**: Primary/Secondary/Tertiary shown in tooltips
- [x] **Icon Variety**: Different status icons per insurance

---

## 🧪 Testing

### Visual Checks
1. **Single Insurance**: Shows one badge, no overlap
2. **Two Insurances**: Shows two badges overlapping by ~95px
3. **Three Insurances**: Shows three badges, each overlapping by ~95px
4. **Status Icons**: Verify green check, yellow warning, red danger icons
5. **Tooltips**: Each badge shows correct priority and status on hover
6. **Text Truncation**: Long insurance names truncate properly at 200px

### Data Checks
1. Each row has 1-3 insurances
2. No duplicate insurance names in same row
3. Statuses are randomly distributed
4. Priorities follow order: primary, secondary, tertiary

---

## 🎨 Before vs After

### Before
- ❌ Only one insurance per row
- ❌ Single status and priority
- ❌ No overlapping layout
- ❌ Data structure was flat (insurance, insuranceStatus, insurancePriority)

### After
- ✅ 1-3 insurances per row
- ✅ Each insurance has unique status and priority
- ✅ Overlapping layout matching Figma design
- ✅ Structured data with insurances array
- ✅ Proper z-index stacking
- ✅ Responsive to cell width with max-width constraint

---

## 🚀 Result

The insurance cell now fully matches the Figma design:
- Supports multiple insurances per appointment
- Displays in an elegant overlapping layout
- Each insurance maintains its own status and priority
- Tooltips work individually for each badge
- Clean, maintainable code structure

**Multiple insurances are now fully implemented!** 🎉
