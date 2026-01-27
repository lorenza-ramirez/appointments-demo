# 🚀 Start Development Server

## Quick Start

```bash
npm run dev:clean
```

**That's it!** Your server will start at `http://localhost:3000` with the latest code.

---

## Why `dev:clean` instead of `dev`?

### ❌ Problem with `npm run dev`
If you run it multiple times, you get multiple servers:
- Port 3000: Old code
- Port 3001: New code  
- **Result**: Confusion about which code you're seeing

### ✅ Solution: `npm run dev:clean`
Automatically:
1. Kills any old servers
2. Starts fresh on port 3000
3. Guarantees latest code

---

## All Commands

| Command | Use Case |
|---------|----------|
| `npm run dev:clean` | **Start dev (recommended)** |
| `npm run dev` | Start dev (may use port 3001 if 3000 is busy) |
| `npm run kill` | Stop all dev servers |
| `npm run check-ports` | See what's running |
| `npm run build` | Production build |

---

## Troubleshooting

### Still seeing old code?

1. **Hard refresh**: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
2. **Check ports**: `npm run check-ports`
3. **Kill and restart**: `npm run dev:clean`

### Port already in use?

```bash
npm run kill
npm run dev
```

---

## Remember

- ✅ Always use `npm run dev:clean`
- ✅ Bookmark `http://localhost:3000`
- ✅ Stop server with `Ctrl+C` when done
- ❌ Don't run `npm run dev` multiple times
- ❌ Don't use `localhost:3001` (means 3000 was busy)

---

**For full details, see**: `DEV_SERVER_GUIDE.md` and `PORT_CONFLICT_FIX.md`
