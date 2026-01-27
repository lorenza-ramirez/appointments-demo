# Quick Start Guide

Get the appointments table running in 3 simple steps!

## Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

## Installation

### 1. Install Dependencies

```bash
npm install
```

This will install:
- React 18
- React DOM 18
- Vite (build tool)
- TypeScript definitions

### 2. Start Development Server

```bash
npm run dev
```

The application will open automatically at `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
```

Build output will be in the `dist/` folder.

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure Quick Reference

```
/Appointments
├── design-system.json         ← Design tokens (colors, typography, spacing)
├── src/
│   ├── main.jsx              ← Entry point
│   ├── App.jsx               ← Main app
│   ├── components/           ← React components
│   │   ├── AppointmentsTable.jsx
│   │   ├── PageHeader.jsx
│   │   ├── FilterHeader.jsx
│   │   ├── TableHeader.jsx
│   │   ├── TableRow.jsx
│   │   ├── Button.jsx
│   │   ├── IconButton.jsx
│   │   ├── Badge.jsx
│   │   ├── Checkbox.jsx
│   │   └── Divider.jsx
│   └── styles/               ← CSS files
│       └── theme.css         ← CSS variables from design system
```

## Quick Customization

### Change Colors

Edit `design-system.json`:

```json
{
  "colors": {
    "primary": {
      "accent2": {
        "500": "#1132ee"  ← Change this to your brand color
      }
    }
  }
}
```

Then update the corresponding CSS variable in `src/styles/theme.css`:

```css
:root {
  --color-accent2-500: #1132ee;  ← Update this too
}
```

### Modify Sample Data

Edit `src/components/AppointmentsTable.jsx`, line 8+:

```jsx
const [appointments] = useState([
  {
    id: 1,
    time: '8:00 AM',
    patient: 'Your Patient Name',
    // ... modify as needed
  }
]);
```

### Add New Components

1. Create component file: `src/components/YourComponent.jsx`
2. Create styles: `src/styles/YourComponent.css`
3. Import in parent component

Example:

```jsx
// src/components/YourComponent.jsx
import React from 'react';
import '../styles/YourComponent.css';

const YourComponent = () => {
  return (
    <div className="your-component">
      {/* Your content */}
    </div>
  );
};

export default YourComponent;
```

## Common Issues

### Port 3000 Already in Use

Edit `vite.config.js`:

```js
export default defineConfig({
  server: {
    port: 3001  // Change to any available port
  }
});
```

### Styles Not Applying

1. Check that `theme.css` is imported in `App.jsx`
2. Verify CSS custom properties are used correctly
3. Clear browser cache (Cmd/Ctrl + Shift + R)

### Components Not Rendering

1. Check console for errors (F12)
2. Verify imports are correct
3. Ensure all dependencies are installed

## Next Steps

1. **Read the README**: `README.md` for full documentation
2. **Design System Docs**: `DESIGN_SYSTEM.md` for design tokens usage
3. **Customize**: Start modifying components to fit your needs
4. **Deploy**: Use `npm run build` and deploy the `dist/` folder

## Need Help?

- Check `README.md` for detailed documentation
- Review `DESIGN_SYSTEM.md` for design token reference
- Look at existing components for examples

## Font Setup

The design uses the **Satoshi** font. You have two options:

### Option 1: Use a Font CDN (Quick)

Add to `index.html`:

```html
<link href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap" rel="stylesheet">
```

### Option 2: Self-Host (Recommended for Production)

1. Download Satoshi font files
2. Place in `public/fonts/`
3. Update `theme.css`:

```css
@font-face {
  font-family: 'Satoshi';
  src: url('/fonts/Satoshi-Regular.woff2') format('woff2');
  font-weight: 400;
}
/* Add Medium (500) and Bold (700) variants */
```

## Icon Library

The current implementation uses inline SVG icons. For production, consider:

- **Heroicons**: https://heroicons.com/
- **Lucide React**: https://lucide.dev/
- **React Icons**: https://react-icons.github.io/react-icons/

Install example (Lucide):

```bash
npm install lucide-react
```

Usage:

```jsx
import { User, Calendar, AlertCircle } from 'lucide-react';

<User size={16} />
```

Happy coding! 🚀
