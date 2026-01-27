# RCM - Appointments List - Detailed Views

A React-based appointments management system designed from Figma with a comprehensive design system.

## 🚀 Quick Start

```bash
npm install
npm run dev:clean  # Recommended: Ensures fresh server on port 3000
```

Open `http://localhost:3000`

**Important**: Always use `npm run dev:clean` instead of `npm run dev` to avoid running multiple servers. See `START_DEV_SERVER.md` for details.

## Features

- **Design System**: Complete design tokens in JSON format for consistent styling
- **Responsive Layout**: Fully responsive appointments table with grouped time slots
- **Interactive Components**: Buttons, badges, checkboxes, and interactive elements
- **Component Architecture**: Modular, reusable components following best practices
- **Hover States**: Row hover effects showing collect actions and checkboxes
- **Time Grouping**: Appointments organized by time slots with collapsible headers

## Design System

The design system is defined in `design-system.json` and includes:

### Colors
- Primary/Accent colors
- Text colors (on neutral, colored, and surface backgrounds)
- Surface colors (neutral variants, transparent)
- Shape colors (outlines, semantic states)
- Component-specific colors (tabs, badges, alerts)

### Typography
- Font Family: Satoshi
- Font Sizes: XS (12px), S (14px), M (14.08px)
- Font Weights: Regular (400), Medium (500), Bold (700)
- Predefined text styles for consistency

### Spacing
- XS: 2px
- S: 4px
- M: 8px
- L: 12px
- XL: 16px
- XXL: 20px

### Border Radius
- Small: 2px
- Medium: 6px
- Large: 8px
- Pill/Buttons/Badges: 50px

### Shadows & Gradients
- Collect column shadow
- AI gradient for special features

## Project Structure

```
/Appointments
├── design-system.json          # Design tokens and variables
├── package.json
├── vite.config.js
├── index.html
├── src/
│   ├── main.jsx               # Entry point
│   ├── App.jsx                # Main app component
│   ├── components/
│   │   ├── AppointmentsTable.jsx  # Main table component
│   │   ├── PageHeader.jsx         # Top navigation and actions
│   │   ├── FilterHeader.jsx       # Filter and display controls
│   │   ├── TableHeader.jsx        # Column headers
│   │   ├── TableRow.jsx           # Individual appointment row
│   │   ├── Button.jsx             # Reusable button component
│   │   ├── IconButton.jsx         # Icon-only button
│   │   ├── Badge.jsx              # Status badges and chips
│   │   ├── Checkbox.jsx           # Checkbox component
│   │   └── Divider.jsx            # Vertical/horizontal divider
│   └── styles/
│       ├── theme.css              # CSS variables from design system
│       ├── AppointmentsTable.css
│       ├── PageHeader.css
│       ├── FilterHeader.css
│       ├── TableHeader.css
│       ├── TableRow.css
│       ├── Button.css
│       ├── IconButton.css
│       ├── Badge.css
│       ├── Checkbox.css
│       └── Divider.css
```

## Components

### AppointmentsTable
Main container component that orchestrates the entire appointments view.

### PageHeader
Top navigation with tabs ("All Appointments", "Check-in Today") and action buttons:
- Live Eligibility Check
- Review Charges
- Walk-In Patient (primary action)

### FilterHeader
Controls for filtering and display options.

### TableHeader
Column headers for the table (Time, Patient, Alerts, Insurance, Charges, Balance, Tags).

### TableRow
Individual appointment row with:
- Time
- Patient name (clickable link)
- Alert count badge
- Insurance provider badge
- Charges (multiple badges possible)
- Balance information
- Tags/Categories
- Hover-revealed collect actions

### Reusable Components
- **Button**: Variants (primary, secondary, tertiary), with optional icons
- **IconButton**: Icon-only buttons for compact actions
- **Badge**: Multiple variants (default, success, alert, charge, chip)
- **Checkbox**: Standard checkbox with states (checked, unchecked, indeterminate)
- **Divider**: Vertical or horizontal separators

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## Design Tokens Usage

All design tokens from `design-system.json` are mapped to CSS custom properties in `theme.css`. Use them in your styles:

```css
/* Example */
.my-component {
  color: var(--text-on-neutral-lighter-primary);
  background-color: var(--surface-base);
  border-radius: var(--radius-large);
  padding: var(--spacing-m);
  font-family: var(--font-family-main);
}
```

## Customization

To customize the design:

1. **Colors**: Update values in `design-system.json` under the `colors` section
2. **Typography**: Modify font sizes, weights, and styles in the `typography` section
3. **Spacing**: Adjust spacing scale in the `spacing` section
4. **Border Radius**: Change corner radius values in `borderRadius` section

After updating `design-system.json`, update the corresponding CSS variables in `src/styles/theme.css`.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Technology Stack

- React 18
- Vite (build tool)
- CSS Modules with CSS Custom Properties
- Modern ES6+ JavaScript

## Notes

- The Satoshi font should be loaded from a font service or local files
- Icons are currently placeholder SVGs - replace with your icon library of choice
- Image assets from Figma are referenced as localhost URLs - replace with actual asset URLs in production

## License

Private - Internal Use Only
