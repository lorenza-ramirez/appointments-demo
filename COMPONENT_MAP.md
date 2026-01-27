# Component Map: Figma → React

Visual guide mapping Figma design to React components.

---

## 🗺️ Component Hierarchy

```
AppointmentsTable (Main Container)
│
├── PageHeader
│   ├── Tab Menu
│   │   ├── Tab Item (Inactive): "All Appointments (876)"
│   │   ├── Divider
│   │   └── Tab Item (Active): "Check-in Today (80)"
│   │
│   └── Actions
│       ├── Button (Tertiary): "Live Eligibility Check"
│       ├── Divider
│       ├── IconButton: "..."
│       ├── Button (Secondary): "Review Charges"
│       └── Button (Primary): "Walk-In Patient"
│
├── FilterHeader
│   ├── Button (Secondary): "Filter"
│   └── Button (Secondary): "Display"
│
└── Table Container
    ├── TableHeader
    │   ├── Left Utility (Checkbox - hidden)
    │   ├── Column: "Time"
    │   ├── Column: "Patient"
    │   ├── Column: "Alerts"
    │   ├── Column: "Insurance"
    │   ├── Column: "Charges"
    │   ├── Column: "Balance"
    │   └── Column: "Tags"
    │
    └── Table Body
        ├── Time Group: "8:00 am (2)"
        │   ├── TableRow (Appointment 1)
        │   └── TableRow (Appointment 2)
        │
        ├── Time Group: "9:00 am (2)"
        │   ├── TableRow (Appointment 3)
        │   └── TableRow (Appointment 4)
        │
        └── ... more time groups
```

---

## 📋 Component Breakdown

### 1. AppointmentsTable
**File**: `src/components/AppointmentsTable.jsx`  
**Figma**: Frame "Table" (Node ID: 4226:258092)

**Purpose**: Main container that orchestrates the entire view

**Contains**:
- PageHeader
- FilterHeader
- TableHeader
- Time Groups with TableRows

**Data**:
- Appointments array (12 sample records)
- Time groups array (6 groups)

---

### 2. PageHeader
**File**: `src/components/PageHeader.jsx`  
**Figma**: "PageHeader" (Node ID: 4226:258093)

**Purpose**: Top navigation with tabs and actions

**Elements**:
| Element | Type | Text/Label |
|---------|------|------------|
| Tab 1 | Tab Item (Inactive) | "All Appointments (876)" |
| Divider | Vertical Line | - |
| Tab 2 | Tab Item (Active) | "Check-in Today (80)" |
| Button 1 | Tertiary + Icon | "Live Eligibility Check" |
| Divider | Vertical Line | - |
| IconButton | Icon Only | "..." (More options) |
| Button 2 | Secondary | "Review Charges" |
| Button 3 | Primary + Icon | "Walk-In Patient" |

**Styles**:
- Background: White
- Border Bottom: 1px #e6e6e6
- Padding: 12px 16px 12px 12px

---

### 3. FilterHeader
**File**: `src/components/FilterHeader.jsx`  
**Figma**: "FilterHeader" (Node ID: 4226:258094)

**Purpose**: Filter and display controls

**Elements**:
| Element | Type | Text/Label | Icon |
|---------|------|------------|------|
| Button 1 | Secondary + Icon | "Filter" | filter_list |
| Button 2 | Secondary + Icon | "Display" | tune |

**Styles**:
- Background: White
- Border Bottom: 1px #e6e6e6
- Padding: 12px 16px 12px 12px
- Layout: Space Between

---

### 4. TableHeader
**File**: `src/components/TableHeader.jsx`  
**Figma**: "ContentHeader" (Node ID: 4226:258097)

**Purpose**: Column headers for the table

**Columns**:
| Column | Width | Alignment |
|--------|-------|-----------|
| Checkbox | 116px | Left (hidden) |
| Time | 85px | Left |
| Patient | 130px | Left |
| Alerts | 112px | Left |
| Insurance | 318px | Left |
| Charges | 329px | Left |
| Balance | 138px | Left |
| Tags | 323px | Left |

**Styles**:
- Background: #f7f7f7
- Border Bottom: 1px #e6e6e6
- Height: 44px
- Font: Satoshi Medium, 14.08px

---

### 5. TableRow
**File**: `src/components/TableRow.jsx`  
**Figma**: "Row" (Node ID: 4226:258100)

**Purpose**: Individual appointment row with all details

**Structure**:
```
TableRow
├── Left Actions
│   ├── Checkbox (hidden until hover)
│   └── Icon Buttons (Notes)
│       ├── Mobile Off Icon
│       └── Chat Icon
│
├── Cells (8 columns)
│   ├── Time (8:00 AM)
│   ├── Patient (Link: Malik Jones)
│   ├── Alerts (Badge: "3 Alerts")
│   ├── Insurance (Badge: "Metro Health Services")
│   ├── Charges (Badge: "Deductible $20.00")
│   ├── Balance (Badge: "Balance $20.00")
│   └── Tags (Chips: "Active Payment Plans", "+1")
│
└── Collect Actions (hidden until hover)
    ├── IconButton (AI Assist)
    └── Button ("Collect" →)
```

**Props**:
```javascript
{
  id: 1,
  time: '8:00 AM',
  patient: 'Malik Jones',
  alerts: 3,
  insurance: 'Metro Health Services',
  charges: ['Deductible $20.00'],
  balance: 'Balance $20.00',
  tags: ['Active Payment Plans']
}
```

**Interactive States**:
- Default: Checkbox and Collect Actions hidden
- Hover: Background #f7f7f7, show Checkbox and Collect Actions

---

## 🎨 Reusable Components

### 6. Button
**File**: `src/components/Button.jsx`  
**Figma**: Various button instances

**Variants**:
| Variant | Background | Text | Border | Usage |
|---------|-----------|------|--------|-------|
| Primary | #181b1b | White | None | "Walk-In Patient" |
| Secondary | White | #1a1a1a | #e6e6e6 | "Review Charges", "Filter" |
| Tertiary | Transparent | #1a1a1a | None | "Live Eligibility Check" |

**Props**:
```javascript
{
  variant: 'primary' | 'secondary' | 'tertiary',
  icon: ReactNode,
  iconPosition: 'left' | 'right',
  onClick: () => void,
  disabled: boolean
}
```

---

### 7. IconButton
**File**: `src/components/IconButton.jsx`  
**Figma**: IconButton instances

**Variants**:
| Variant | Background | Border | Usage |
|---------|-----------|--------|-------|
| Default | White | #e6e6e6 | "..." menu |
| Transparent | Transparent | None | Note icons |

**Props**:
```javascript
{
  icon: ReactNode,
  variant: 'default' | 'transparent',
  tooltip: string,
  onClick: () => void
}
```

---

### 8. Badge
**File**: `src/components/Badge.jsx`  
**Figma**: Badge/Chip instances

**Variants**:
| Variant | Background | Border | Icon | Usage |
|---------|-----------|--------|------|-------|
| Alert | White | #e6e6e6 | Red notification | "3 Alerts" |
| Success | White | #e6e6e6 | Green checkmark | Insurance |
| Charge | White | #d1d1d1 | Dollar icon | Charges |
| Chip | #f2f2f2 | None | None | Tags |

**Props**:
```javascript
{
  variant: 'default' | 'alert' | 'success' | 'charge' | 'chip',
  icon: ReactNode,
  children: string
}
```

---

### 9. Checkbox
**File**: `src/components/Checkbox.jsx`  
**Figma**: Checkbox component

**States**:
| State | Visual | Border | Background |
|-------|--------|--------|------------|
| Unchecked | Empty | 40% black | White |
| Checked | Checkmark | #1132ee | #1132ee |
| Indeterminate | Dash | #1132ee | #1132ee |
| Disabled | Grayed | #cccccc | #f7f7f7 |

**Props**:
```javascript
{
  checked: boolean,
  indeterminate: boolean,
  disabled: boolean,
  onChange: () => void
}
```

---

### 10. Divider
**File**: `src/components/Divider.jsx`  
**Figma**: Divider instances

**Orientations**:
| Orientation | Size | Color | Usage |
|------------|------|-------|-------|
| Vertical | 1px width | #e6e6e6 | PageHeader sections |
| Horizontal | 1px height | #e6e6e6 | Section separators |

**Props**:
```javascript
{
  orientation: 'vertical' | 'horizontal'
}
```

---

## 🎯 Component Usage Examples

### Example 1: Creating a Button

```jsx
import Button from './components/Button';

// Primary button with icon
<Button 
  variant="primary" 
  icon={<YourIcon />}
>
  Walk-In Patient
</Button>

// Secondary button without icon
<Button variant="secondary">
  Review Charges
</Button>
```

### Example 2: Creating a Badge

```jsx
import Badge from './components/Badge';

// Alert badge
<Badge 
  variant="alert"
  icon={<AlertIcon />}
>
  3 Alerts
</Badge>

// Chip (tag)
<Badge variant="chip">
  Active Payment Plans
</Badge>
```

### Example 3: Creating a Row

```jsx
import TableRow from './components/TableRow';

<TableRow 
  appointment={{
    id: 1,
    time: '8:00 AM',
    patient: 'Malik Jones',
    alerts: 3,
    insurance: 'Metro Health Services',
    charges: ['Deductible $20.00'],
    balance: 'Balance $20.00',
    tags: ['Active Payment Plans']
  }}
/>
```

---

## 📊 Component Size Reference

### Width Specifications

| Component/Column | Width | Notes |
|-----------------|-------|-------|
| Checkbox Column | 116px | Hidden by default |
| Time Column | 85px | Fixed width |
| Patient Column | 130px | Fixed width |
| Alerts Column | 112px | Fixed width |
| Insurance Column | 318px | Fixed width |
| Charges Column | 329px | Fixed width |
| Balance Column | 138px | Fixed width |
| Tags Column | 323px | Fixed width |
| Collect Column | ~159px | Right-aligned |

### Height Specifications

| Component | Height | Notes |
|-----------|--------|-------|
| PageHeader | 52px | Including padding |
| FilterHeader | 52px | Including padding |
| TableHeader | 44px | Fixed height |
| TableRow | 48px | Minimum height |
| Time Group Header | 40px | Sticky header |

---

## 🎨 Visual Component Map

```
┌─────────────────────────────────────────────────────────┐
│ PageHeader (52px)                                       │
│ ┌─────────────┬─────────────────────────────────────┐  │
│ │ Tabs        │ Actions                             │  │
│ │ ○ All (876) │ [Live Check] | ⋮ [Review] [Walk-In]│  │
│ │ ● Check (80)│                                     │  │
│ └─────────────┴─────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ FilterHeader (52px)                                     │
│ [Filter ▼]                              [Display ⚙]    │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ TableHeader (44px)                                      │
│ ☐ Time │ Patient │ Alerts │ Insurance │ Charges │ ...  │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ 8:00 am (2) ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
├─────────────────────────────────────────────────────────┤
│ ☐ 📱💬│8:00 AM│Malik Jones│⚠3 Alerts│✓ Metro...│💲$20│ │
│                                           [Collect →]   │
├─────────────────────────────────────────────────────────┤
│ ☐ 📱💬│8:30 AM│Avery Baker│⚠3 Alerts│NF-Travel│💲$20│ │
│                                           [Collect →]   │
└─────────────────────────────────────────────────────────┘
```

---

## 🔗 File Relationships

```
App.jsx
  └─ AppointmentsTable.jsx
      ├─ PageHeader.jsx
      │   ├─ Button.jsx
      │   ├─ IconButton.jsx
      │   └─ Divider.jsx
      │
      ├─ FilterHeader.jsx
      │   └─ Button.jsx
      │
      ├─ TableHeader.jsx
      │   └─ Checkbox.jsx
      │
      └─ TableRow.jsx (×12)
          ├─ Checkbox.jsx
          ├─ IconButton.jsx
          ├─ Badge.jsx (multiple)
          └─ Button.jsx
```

---

## 🎯 Quick Reference

| Need | File | Line |
|------|------|------|
| Change tab labels | PageHeader.jsx | ~15 |
| Modify columns | TableHeader.jsx | ~10 |
| Update sample data | AppointmentsTable.jsx | ~8 |
| Change colors | theme.css | ~5 |
| Button variants | Button.jsx | ~10 |
| Badge styles | Badge.jsx | ~8 |

---

**This map shows exactly how the Figma design translates to React components.**

For more details:
- Component code: `src/components/`
- Component styles: `src/styles/`
- Design tokens: `design-system.json`
