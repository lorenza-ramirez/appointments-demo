# Design System Documentation

This document describes the design system extracted from the Figma file and how to use it consistently across the application.

## Overview

The design system is defined in `design-system.json` and implemented as CSS custom properties in `src/styles/theme.css`. This ensures consistency across all components and makes it easy to maintain and update the visual design.

## Color System

### Primary Colors

#### Accent Colors
- `--color-accent1-default` (#181b1b): Primary dark accent
- `--color-accent1-25` (#f7f8f8): Light accent variant
- `--color-accent2-0` (#ffffff): White
- `--color-accent2-500` (#1132ee): Primary blue for links and active states

**Usage:**
```css
.primary-button {
  background-color: var(--color-accent1-default);
}

.active-link {
  color: var(--color-accent2-500);
}
```

### Text Colors

#### On Neutral Surfaces
- `--text-on-neutral-lighter-primary` (#1a1a1a): Dark text on light backgrounds
- `--text-on-neutral-darker-primary` (#ffffff): Light text on dark backgrounds

#### On Colored Surfaces
- `--text-on-colored-darker` (#ffffff): Text on colored backgrounds

#### On Generic Surfaces
- `--text-on-surface-primary` (#0f0f0f): Standard text color

**Usage:**
```css
.body-text {
  color: var(--text-on-neutral-lighter-primary);
}

.dark-surface-text {
  color: var(--text-on-neutral-darker-primary);
}
```

### Surface Colors

#### Neutral Surfaces
- `--surface-neutral-lighter-surface` (#ffffff): Base white surface
- `--surface-neutral-lighter-variant1` (#f7f7f7): Light gray variant
- `--surface-neutral-lighter-variant2` (#f2f2f2): Slightly darker gray variant
- `--surface-neutral-darker-inverse` (#1a1a1a): Dark surface for inverted UI
- `--surface-neutral-transparent`: Transparent surface

**Usage:**
```css
.card {
  background-color: var(--surface-neutral-lighter-surface);
}

.row:hover {
  background-color: var(--surface-neutral-lighter-variant1);
}
```

### Shape Colors

#### Outlines & Borders
- `--shape-on-surface-outlines` (#e6e6e6): Standard border color
- `--outlines-variant1` (#d1d1d1): Alternative border color

#### Opacity Variants
- `--shape-on-surface-primary` (#0f0f0f): 100% opacity
- `--shape-on-surface-secondary` (rgba(0,0,0,0.6)): 60% opacity
- `--shape-on-surface-tertiary` (rgba(0,0,0,0.4)): 40% opacity

#### Semantic Colors
- `--shape-semantic-success` (#3f8d5c): Success state
- `--shape-semantic-success-light` (#479e4c): Light success variant
- `--shape-semantic-warning` (#cc7a00): Warning state
- `--shape-semantic-danger` (#e91916): Danger/error state
- `--shape-semantic-highlight` (#1b83e4): Highlight/info state

#### State Colors
- `--shape-state-disabled` (#b3b3b3): Disabled state
- `--shape-state-disabled-outline` (#cccccc): Disabled outline

**Usage:**
```css
.input {
  border: 1px solid var(--shape-on-surface-outlines);
}

.success-badge {
  color: var(--shape-semantic-success);
}

.button:disabled {
  color: var(--shape-state-disabled);
}
```

### Component-Specific Colors

#### Tabs
- `--comp-tab-content-active` (#1033ef): Active tab text
- `--comp-tab-content-inactive` (#666666): Inactive tab text
- `--comp-tab-fill-active` (#e7eafd): Active tab background
- `--comp-tab-fill-inactive`: Transparent

#### Badges
- `--comp-badge-grey-shape` (#666666): Gray badge color

#### Alerts
- `--comp-alerts-danger-shape` (#e8303f): Danger alert color

## Typography System

### Font Family
- **Primary**: Satoshi
- **Fallback**: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif

```css
font-family: var(--font-family-main);
```

### Font Sizes
- `--font-size-xs`: 12px (Extra Small - badges, labels)
- `--font-size-s`: 14px (Small - body text)
- `--font-size-m`: 14.08px (Medium - buttons)

### Line Heights
- `--line-height-s`: 18px (For 12px text)
- `--line-height-m`: 24px (For 14px text)

### Font Weights
- `--font-weight-regular`: 400 (Body text)
- `--font-weight-medium`: 500 (Buttons, labels, emphasis)
- `--font-weight-bold`: 700 (Headers, strong emphasis)

### Predefined Text Styles

#### Body Text
```css
/* Small Body - Bold */
.body-s-bold {
  font-family: var(--font-family-main);
  font-size: var(--font-size-s);
  font-weight: var(--font-weight-medium);
  line-height: var(--line-height-m);
  letter-spacing: 0;
}

/* Small Body - Regular */
.body-s-regular {
  font-family: var(--font-family-main);
  font-size: 14.08px;
  font-weight: var(--font-weight-regular);
  line-height: var(--line-height-m);
}

/* Extra Small Body */
.body-xs {
  font-family: var(--font-family-main);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  line-height: 18.08px;
}
```

#### Button Labels
```css
.button-label {
  font-family: var(--font-family-main);
  font-size: 14.08px;
  font-weight: var(--font-weight-medium);
  line-height: var(--line-height-m);
  letter-spacing: 0;
}
```

#### Links
```css
.link-small {
  font-family: var(--font-family-main);
  font-size: 14px;
  font-weight: var(--font-weight-medium);
  line-height: 20px;
  color: var(--color-accent2-500);
}
```

#### Badge Labels
```css
.badge-label {
  font-family: var(--font-family-main);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  line-height: var(--line-height-s);
  letter-spacing: -0.5px;
}
```

## Spacing System

Use consistent spacing across the application:

- `--spacing-xs`: 2px
- `--spacing-s`: 4px
- `--spacing-m`: 8px (Most common)
- `--spacing-l`: 12px
- `--spacing-xl`: 16px
- `--spacing-xxl`: 20px

**Usage:**
```css
.component {
  padding: var(--spacing-m);
  gap: var(--spacing-m);
  margin: var(--spacing-l);
}

.button {
  padding: var(--spacing-xs) var(--spacing-xl);
}
```

## Border Radius System

- `--radius-small`: 2px (Checkboxes)
- `--radius-medium`: 6px (Tooltips)
- `--radius-large`: 8px (Tabs, chips)
- `--radius-pill`: 50px (Buttons, badges)
- `--radius-buttons`: 50px
- `--radius-badges`: 50px

**Usage:**
```css
.button {
  border-radius: var(--radius-buttons);
}

.chip {
  border-radius: var(--radius-large);
}

.checkbox {
  border-radius: var(--radius-small);
}
```

## Shadows

```css
.collect-column {
  box-shadow: var(--shadow-collect-column);
  /* -5px 0px 4px 0px rgba(0, 0, 0, 0.06) */
}
```

## Gradients

```css
.ai-element {
  background: var(--gradient-ai);
  /* linear-gradient(-88.6033deg, rgb(128, 68, 255) 2.281%, 
     rgb(69, 84, 229) 50.375%, rgb(38, 112, 255) 98.469%) */
}
```

## Component Patterns

### Buttons

#### Primary Button
```css
.btn-primary {
  background-color: var(--color-accent1-default);
  color: var(--text-on-colored-darker);
  border-radius: var(--radius-buttons);
  padding: var(--spacing-xs) var(--spacing-xl) var(--spacing-xs) var(--spacing-l);
  font-weight: var(--font-weight-medium);
}
```

#### Secondary Button
```css
.btn-secondary {
  background-color: var(--surface-neutral-lighter-surface);
  color: var(--text-on-neutral-lighter-primary);
  border: 1px solid var(--shape-on-surface-outlines);
  border-radius: var(--radius-buttons);
}
```

#### Tertiary Button
```css
.btn-tertiary {
  background-color: transparent;
  color: var(--text-on-neutral-lighter-primary);
  border: none;
}
```

### Badges

#### Default Badge
```css
.badge {
  background-color: var(--surface-neutral-lighter-surface);
  border: 1px solid var(--shape-on-surface-outlines);
  border-radius: var(--radius-badges);
  padding: 5px var(--spacing-xl) 5px var(--spacing-m);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
}
```

#### Success Badge
```css
.badge-success {
  border-color: var(--shape-on-surface-outlines);
  color: var(--shape-semantic-success-light);
}
```

#### Chip
```css
.chip {
  background-color: var(--surface-neutral-lighter-variant2);
  border-radius: var(--radius-large);
  padding: 4.5px var(--spacing-m);
  font-size: var(--font-size-xs);
}
```

### Interactive States

#### Hover States
```css
.interactive:hover {
  background-color: var(--surface-neutral-lighter-variant1);
}

.button:hover {
  opacity: 0.9;
}
```

#### Disabled States
```css
.element:disabled {
  color: var(--shape-state-disabled);
  border-color: var(--shape-state-disabled-outline);
  cursor: not-allowed;
  opacity: 0.5;
}
```

#### Focus States
```css
.element:focus {
  outline: 2px solid var(--color-accent2-500);
  outline-offset: 2px;
}
```

## Best Practices

1. **Always use design tokens** instead of hardcoded values
2. **Maintain consistency** by using predefined text styles
3. **Use semantic naming** - prefer `var(--surface-base)` over direct color values
4. **Follow spacing scale** - use defined spacing values for padding, margins, and gaps
5. **Respect component patterns** - use established button and badge styles
6. **Consider accessibility** - ensure sufficient color contrast
7. **Test responsive behavior** - design tokens work at all screen sizes

## Extending the Design System

When adding new components:

1. Check if existing tokens can be used
2. If new tokens are needed, add them to `design-system.json`
3. Map new tokens to CSS variables in `theme.css`
4. Document the new patterns in this file
5. Ensure consistency with existing components

## Updates and Maintenance

To update the design system:

1. Modify values in `design-system.json`
2. Update corresponding CSS variables in `theme.css`
3. Test all components to ensure changes don't break existing UI
4. Update this documentation if new tokens are added

## Resources

- Figma Design: [RCM - Appointments - List - Detailed Views](https://www.figma.com/design/nX7Tlhd2IjEAxpEuev3UiM/RCM---Appointments---List---Detailed-Views?node-id=4226-258092)
- Font: Satoshi (load from your font provider)
- Icons: SVG inline (replace with your icon library)
