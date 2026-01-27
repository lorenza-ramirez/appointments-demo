# Dev Server Guide - Preventing Port Conflicts

## The Problem

If you see different code on `localhost:3000` vs `localhost:3001`, you have **multiple dev servers running simultaneously**.

### Why This Happens

1. You run `npm run dev` multiple times without stopping the previous server
2. Vite detects port 3000 is busy and automatically uses port 3001
3. Now you have:
   - **Port 3000**: Old server (old code) 
   - **Port 3001**: New server (new code)
4. Whichever tab you're viewing determines which version you see

## The Solution

### Option 1: Always Kill Old Servers First (Recommended)

```bash
npm run dev:clean
```

This automatically:
1. Kills any servers on ports 3000-3001
2. Starts a fresh dev server on port 3000

### Option 2: Manual Cleanup

```bash
# Kill existing servers
npm run kill

# Then start fresh
npm run dev
```

### Option 3: Check What's Running

```bash
npm run check-ports
```

Shows all processes using ports 3000-3001.

## Best Practices

### ✅ DO

- **Always use `npm run dev:clean`** when starting development
- Close terminal tabs/windows when done (Cmd+W kills the process)
- Check if server is already running before starting a new one
- Bookmark `http://localhost:3000` (not 3001)

### ❌ DON'T

- Run `npm run dev` multiple times without killing the old server
- Keep multiple terminal tabs with `npm run dev` running
- Forget that port 3001 means port 3000 is already occupied

## Quick Commands

| Command | What It Does |
|---------|--------------|
| `npm run dev:clean` | Kill old servers + start fresh (safest) |
| `npm run dev` | Start server (will use 3001 if 3000 is busy) |
| `npm run kill` | Kill all dev servers on ports 3000-3001 |
| `npm run check-ports` | See what's running |
| `Ctrl+C` in terminal | Stop current dev server gracefully |

## Troubleshooting

### "Still seeing old code after killing servers"

1. **Hard refresh**: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
2. **Clear cache**: DevTools → Network tab → "Disable cache" checkbox
3. **Clear all**: DevTools → Application tab → "Clear site data"

### "Port 3000 still in use after running kill script"

Try manually:
```bash
lsof -ti :3000 | xargs kill -9
lsof -ti :3001 | xargs kill -9
```

### "Want to verify which port has the latest code"

Check terminal output when you run `npm run dev`:
- Shows "Port 3000 is in use..." = You have multiple servers
- Shows "http://localhost:3000/" = Good, using correct port

## Why Port 3000?

The `vite.config.js` explicitly sets:
```js
server: {
  port: 3000,
  open: true
}
```

Port 3001 is only used when 3000 is already occupied.

## Prevention

To ensure you never have this issue:

1. **Add to your workflow**: Always start with `npm run dev:clean`
2. **One server at a time**: Never run dev in multiple terminals
3. **Clean shutdown**: Always Ctrl+C to stop the server when done
4. **Check before starting**: Run `npm run check-ports` if unsure

---

**TL;DR**: Use `npm run dev:clean` instead of `npm run dev` to always get a fresh server with the latest code.
