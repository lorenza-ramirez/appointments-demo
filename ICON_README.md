# 🎨 Icon System - Quick Start

## Material Symbols Icons

This project uses **Material Symbols (Outlined)** exclusively.

## Quick Usage

### In Components

```jsx
// Button with icon
<Button iconName="add">Add Item</Button>

// Icon button
<IconButton iconName="more_vert" tooltip="Options" />

// Badge with icon
<Badge iconName="check_circle">Verified</Badge>

// Direct icon
<Icon name="search" />
```

## Available Icons

| Icon | Size | Usage |
|------|------|-------|
| `add` | 14px | Add/Create buttons |
| `arrow_right_alt` | 14px | Navigation, Collect |
| `restart_alt` | 14px | Refresh, Reload |
| `filter_list` | 14px | Filter controls |
| `tune` | 14px | Settings |
| `check_circle` | 16px | Success, Verified |
| `warning_amber` | 16px | Warnings |
| `dangerous` | 16px | Errors |
| `monetization_on` | 16px | Money, Charges |
| `notification_important` | 16px | Alerts |
| `check` | 18px | Checkbox |
| `auto_awesome` | 20px | AI features |
| `more_vert` | 20px | More options |
| `mobile_off` | 20px | Mobile status |
| `chat_bubble` | 20px | Notes, Chat |

## Audit Icons

```bash
npm run audit:icons
```

## Documentation

- **Complete Guide**: [ICON_SYSTEM.md](ICON_SYSTEM.md)
- **Implementation**: [ICON_IMPLEMENTATION_SUMMARY.md](ICON_IMPLEMENTATION_SUMMARY.md)
- **Checklist**: [ICON_SYSTEM_CHECKLIST.md](ICON_SYSTEM_CHECKLIST.md)

## Adding New Icons

1. Add to `src/data/icons.json`:
```json
{
  "new_icon": {
    "name": "new_icon",
    "size": 24,
    "usage": ["Description"]
  }
}
```

2. Use in component:
```jsx
<Button iconName="new_icon">Action</Button>
```

3. Verify:
```bash
npm run audit:icons
```

## Icon Source

All icons from: [Material Symbols](https://fonts.google.com/icons)

**Status**: ✅ 15/15 icons valid and working
