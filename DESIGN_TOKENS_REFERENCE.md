# Design Tokens Reference

Quick reference guide for all design tokens in the system.

## Color Tokens

### Primary Colors

| Token Name | CSS Variable | Value | Usage |
|-----------|--------------|-------|-------|
| Accent 1 Default | `--color-accent1-default` | #181b1b | Primary dark buttons |
| Accent 1 Light | `--color-accent1-25` | #f7f8f8 | Light backgrounds |
| Accent 2 White | `--color-accent2-0` | #ffffff | White surfaces |
| Accent 2 Blue | `--color-accent2-500` | #1132ee | Links, active states |

### Text Colors

| Token Name | CSS Variable | Value | Usage |
|-----------|--------------|-------|-------|
| Text Primary (Light BG) | `--text-on-neutral-lighter-primary` | #1a1a1a | Body text on white |
| Text Primary (Dark BG) | `--text-on-neutral-darker-primary` | #ffffff | Text on dark surfaces |
| Text on Colored Surface | `--text-on-colored-darker` | #ffffff | Text on colored buttons |
| Text on Surface | `--text-on-surface-primary` | #0f0f0f | Standard text |

### Surface Colors

| Token Name | CSS Variable | Value | Usage |
|-----------|--------------|-------|-------|
| Base Surface | `--surface-base` | #ffffff | Main background |
| Surface Lighter | `--surface-neutral-lighter-surface` | #ffffff | Card backgrounds |
| Surface Variant 1 | `--surface-neutral-lighter-variant1` | #f7f7f7 | Table headers, hover |
| Surface Variant 2 | `--surface-neutral-lighter-variant2` | #f2f2f2 | Chips, secondary BG |
| Inverse Surface | `--surface-neutral-darker-inverse` | #1a1a1a | Dark tooltips |
| Transparent Surface | `--surface-neutral-transparent` | transparent | Tertiary buttons |

### Shape/Border Colors

| Token Name | CSS Variable | Value | Usage |
|-----------|--------------|-------|-------|
| Primary Outline | `--shape-on-surface-outlines` | #e6e6e6 | Borders, dividers |
| Outline Variant | `--outlines-variant1` | #d1d1d1 | Alternative borders |
| Shape Primary | `--shape-on-surface-primary` | #0f0f0f | Dark borders (100%) |
| Shape Secondary | `--shape-on-surface-secondary` | rgba(0,0,0,0.6) | Medium borders (60%) |
| Shape Tertiary | `--shape-on-surface-tertiary` | rgba(0,0,0,0.4) | Light borders (40%) |

### Semantic Colors

| Token Name | CSS Variable | Value | Usage |
|-----------|--------------|-------|-------|
| Success | `--shape-semantic-success` | #3f8d5c | Success states |
| Success Light | `--shape-semantic-success-light` | #479e4c | Success badges |
| Warning | `--shape-semantic-warning` | #cc7a00 | Warning states |
| Danger | `--shape-semantic-danger` | #e91916 | Error states |
| Highlight | `--shape-semantic-highlight` | #1b83e4 | Info states |

### State Colors

| Token Name | CSS Variable | Value | Usage |
|-----------|--------------|-------|-------|
| Disabled | `--shape-state-disabled` | #b3b3b3 | Disabled text |
| Disabled Outline | `--shape-state-disabled-outline` | #cccccc | Disabled borders |

### Component Colors

| Token Name | CSS Variable | Value | Usage |
|-----------|--------------|-------|-------|
| Tab Active Text | `--comp-tab-content-active` | #1033ef | Active tab text |
| Tab Inactive Text | `--comp-tab-content-inactive` | #666666 | Inactive tab text |
| Tab Active Fill | `--comp-tab-fill-active` | #e7eafd | Active tab background |
| Tab Inactive Fill | `--comp-tab-fill-inactive` | transparent | Inactive tab BG |
| Badge Grey | `--comp-badge-grey-shape` | #666666 | Grey badges |
| Alert Danger | `--comp-alerts-danger-shape` | #e8303f | Alert badges |
| Notification | `--notification-light` | #e81e17 | Notification dot |

## Typography Tokens

### Font Family

| Token Name | CSS Variable | Value |
|-----------|--------------|-------|
| Main Font | `--font-family-main` | Satoshi |

### Font Sizes

| Token Name | CSS Variable | Value | Usage |
|-----------|--------------|-------|-------|
| Extra Small | `--font-size-xs` | 12px | Badges, labels |
| Small | `--font-size-s` | 14px | Body text |
| Medium | `--font-size-m` | 14.08px | Buttons |

### Line Heights

| Token Name | CSS Variable | Value | Usage |
|-----------|--------------|-------|-------|
| Small | `--line-height-s` | 18px | 12px text |
| Medium | `--line-height-m` | 24px | 14px text |

### Font Weights

| Token Name | CSS Variable | Value | Usage |
|-----------|--------------|-------|-------|
| Regular | `--font-weight-regular` | 400 | Body text |
| Medium | `--font-weight-medium` | 500 | Buttons, emphasis |
| Bold | `--font-weight-bold` | 700 | Headers |

### Text Styles

| Style Name | Properties | Usage |
|-----------|------------|-------|
| Body S Bold | 14px, Medium (500), 24px line | Body text emphasis |
| Body S Regular | 14.08px, Regular (400), 24px line | Standard body |
| Body XS | 12px, Medium (500), 18.08px line | Small text |
| Button Label | 14.08px, Medium (500), 24px line | Button text |
| Link Small | 14px, Medium (500), 20px line | Links |
| Badge Label | 12px, Medium (500), 18px line, -0.5px spacing | Badge text |

## Spacing Tokens

| Token Name | CSS Variable | Value | Usage |
|-----------|--------------|-------|-------|
| Extra Small | `--spacing-xs` | 2px | Tiny gaps |
| Small | `--spacing-s` | 4px | Small gaps |
| Medium | `--spacing-m` | 8px | Standard gaps |
| Large | `--spacing-l` | 12px | Larger gaps |
| Extra Large | `--spacing-xl` | 16px | Component padding |
| 2X Large | `--spacing-xxl` | 20px | Large spacing |

### Spacing Usage Examples

```css
/* Padding */
padding: var(--spacing-m);                    /* 8px all sides */
padding: var(--spacing-xs) var(--spacing-xl); /* 2px top/bottom, 16px left/right */

/* Gap */
gap: var(--spacing-m);                        /* 8px gap */

/* Margin */
margin: var(--spacing-l);                     /* 12px margin */
```

## Border Radius Tokens

| Token Name | CSS Variable | Value | Usage |
|-----------|--------------|-------|-------|
| Small | `--radius-small` | 2px | Checkboxes |
| Medium | `--radius-medium` | 6px | Tooltips |
| Large | `--radius-large` | 8px | Tabs, chips |
| Pill | `--radius-pill` | 50px | Fully rounded |
| Buttons | `--radius-buttons` | 50px | Button corners |
| Badges | `--radius-badges` | 50px | Badge corners |

## Shadow Tokens

| Token Name | CSS Variable | Value |
|-----------|--------------|-------|
| Collect Column | `--shadow-collect-column` | -5px 0px 4px 0px rgba(0,0,0,0.06) |

## Gradient Tokens

| Token Name | CSS Variable | Value |
|-----------|--------------|-------|
| AI Gradient | `--gradient-ai` | linear-gradient(-88.6deg, rgb(128,68,255) 2.28%, rgb(69,84,229) 50.38%, rgb(38,112,255) 98.47%) |

## Usage Examples

### Button Styles

```css
/* Primary Button */
.btn-primary {
  background-color: var(--color-accent1-default);
  color: var(--text-on-colored-darker);
  border-radius: var(--radius-buttons);
  padding: var(--spacing-xs) var(--spacing-xl);
  font-size: var(--font-size-m);
  font-weight: var(--font-weight-medium);
}

/* Secondary Button */
.btn-secondary {
  background-color: var(--surface-neutral-lighter-surface);
  color: var(--text-on-neutral-lighter-primary);
  border: 1px solid var(--shape-on-surface-outlines);
  border-radius: var(--radius-buttons);
}
```

### Badge Styles

```css
/* Default Badge */
.badge {
  background-color: var(--surface-neutral-lighter-surface);
  border: 1px solid var(--shape-on-surface-outlines);
  border-radius: var(--radius-badges);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);
  padding: 5px var(--spacing-xl) 5px var(--spacing-m);
}

/* Success Badge */
.badge-success {
  color: var(--shape-semantic-success-light);
}

/* Chip */
.chip {
  background-color: var(--surface-neutral-lighter-variant2);
  border-radius: var(--radius-large);
}
```

### Table Styles

```css
/* Table Header */
.table-header {
  background-color: var(--surface-neutral-lighter-variant1);
  border-bottom: 1px solid var(--shape-on-surface-outlines);
}

/* Table Row Hover */
.table-row:hover {
  background-color: var(--surface-neutral-lighter-variant1);
}
```

### Text Styles

```css
/* Body Text */
.body-text {
  font-family: var(--font-family-main);
  font-size: var(--font-size-s);
  font-weight: var(--font-weight-regular);
  line-height: var(--line-height-m);
  color: var(--text-on-neutral-lighter-primary);
}

/* Link */
.link {
  font-size: 14px;
  font-weight: var(--font-weight-medium);
  line-height: 20px;
  color: var(--color-accent2-500);
}
```

## Token Categories Summary

| Category | Count | Description |
|----------|-------|-------------|
| Colors | 30+ | All color values |
| Typography | 10 | Font properties |
| Spacing | 6 | Spacing scale |
| Border Radius | 6 | Corner radii |
| Shadows | 1 | Box shadows |
| Gradients | 1 | Background gradients |
| **Total** | **54+** | **All design tokens** |

## Quick Copy-Paste Tokens

### Common Color Combinations

```css
/* Light Surface + Dark Text */
background-color: var(--surface-base);
color: var(--text-on-neutral-lighter-primary);

/* Dark Surface + Light Text */
background-color: var(--surface-neutral-darker-inverse);
color: var(--text-on-neutral-darker-primary);

/* Bordered Element */
border: 1px solid var(--shape-on-surface-outlines);

/* Hover State */
background-color: var(--surface-neutral-lighter-variant1);
```

### Common Typography Patterns

```css
/* Button Text */
font-family: var(--font-family-main);
font-size: var(--font-size-m);
font-weight: var(--font-weight-medium);
line-height: var(--line-height-m);

/* Badge Text */
font-size: var(--font-size-xs);
font-weight: var(--font-weight-medium);
line-height: var(--line-height-s);

/* Body Text */
font-size: var(--font-size-s);
font-weight: var(--font-weight-regular);
line-height: var(--line-height-m);
```

### Common Spacing Patterns

```css
/* Button Padding */
padding: var(--spacing-xs) var(--spacing-xl);

/* Component Gap */
gap: var(--spacing-m);

/* Card Padding */
padding: var(--spacing-xl);
```

## Notes

- All tokens are defined in `design-system.json`
- CSS variables are in `src/styles/theme.css`
- Always use tokens instead of hardcoded values
- Tokens ensure design consistency across the app
- Easy to update theme by changing token values

## Related Documentation

- `DESIGN_SYSTEM.md` - Complete design system guide
- `design-system.json` - Raw token definitions
- `src/styles/theme.css` - CSS variable mappings
