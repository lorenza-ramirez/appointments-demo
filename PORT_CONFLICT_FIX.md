# Port Conflict Fix - Complete Analysis

## Root Cause Identified ✅

You had **6+ Node processes** running simultaneously on ports 3000 and 3001, serving different versions of your code.

### What Happened

1. **Initial state**: `npm run dev` started Vite on port 3000
2. **Problem**: You ran `npm run dev` again without stopping the first server
3. **Vite's behavior**: Detected port 3000 was busy, automatically used port 3001
4. **Result**: Two servers running:
   - `localhost:3000` → Old code (not updated with recent changes)
   - `localhost:3001` → New code (latest changes)
5. **Confusion**: Depending which tab you viewed, you saw different code

### Evidence

From terminal output:
```
Port 3000 is in use, trying another one...
➜  Local:   http://localhost:3001/
```

From process check:
```
6 Node processes on port 3000
1 Node process on port 3001
```

## The Fix

### 1. Created Kill Script

**File**: `scripts/kill-dev-servers.sh`

Automatically finds and kills all processes on ports 3000-3001.

### 2. Updated package.json

Added three new scripts:

```json
{
  "dev:clean": "npm run kill && npm run dev",  // Recommended
  "kill": "bash scripts/kill-dev-servers.sh",   // Manual cleanup
  "check-ports": "lsof -i :3000 -i :3001..."   // Diagnostic
}
```

### 3. Created Documentation

**File**: `DEV_SERVER_GUIDE.md` - Complete guide for developers

## How to Use

### Starting Development (Recommended)

```bash
npm run dev:clean
```

This will:
1. Kill any existing servers on ports 3000-3001
2. Start a fresh server on port 3000
3. Guarantee you're seeing the latest code

### Manual Cleanup

```bash
# Check what's running
npm run check-ports

# Kill old servers
npm run kill

# Start fresh
npm run dev
```

## Why This Won't Happen Again

### Technical Prevention

1. **Explicit port config**: `vite.config.js` sets `port: 3000`
2. **Kill script**: One command cleans everything
3. **Check script**: Easy to diagnose issues
4. **Documentation**: Clear workflow for developers

### Workflow Prevention

**Old workflow** (caused the problem):
```bash
npm run dev  # Started server
# ... work ...
npm run dev  # Started ANOTHER server → port 3001
```

**New workflow** (prevents the problem):
```bash
npm run dev:clean  # Kills old + starts fresh
# ... work ...
npm run dev:clean  # Kills old + starts fresh
```

## Verification

### Confirmed Fixed

- ✅ Killed 6 processes on port 3000
- ✅ Killed 1 process on port 3001
- ✅ Both ports now free
- ✅ Added prevention scripts
- ✅ Documented the issue and solution

### Next Steps for You

1. **Always use**: `npm run dev:clean` instead of `npm run dev`
2. **Bookmark**: `http://localhost:3000` (never use 3001)
3. **When stuck**: Run `npm run check-ports` to diagnose
4. **Share**: Tell your team about `dev:clean` command

## Technical Details

### Why Port 3001?

Vite's auto-port-selection logic:
```js
// When port 3000 is busy:
1. Try port 3000 → occupied
2. Try port 3001 → success!
3. Use port 3001
```

This is **normal Vite behavior** to prevent crashes, but causes confusion when multiple servers run.

### Configuration

**vite.config.js**:
```js
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,  // Preferred port
    open: true   // Auto-open browser
  }
});
```

**No environment variables** affecting ports (no .env files exist).

### Same Build + Entry

Both servers (when running) use:
- ✅ Same `index.html`
- ✅ Same `src/main.jsx`
- ✅ Same `vite.config.js`
- ✅ Same project directory
- ✅ Same mode (development)

**The only difference**: Port 3000 wasn't restarted, so it served stale code.

## Emergency Commands

If `npm run kill` doesn't work:

```bash
# Nuclear option - kill all Node processes on these ports
lsof -ti :3000 | xargs kill -9
lsof -ti :3001 | xargs kill -9

# Verify they're dead
lsof -i :3000 -i :3001
```

## Summary

| Before | After |
|--------|-------|
| Multiple servers running | One server at a time |
| Port 3000 vs 3001 confusion | Always port 3000 |
| Stale code on some ports | Fresh code guaranteed |
| No cleanup tools | `npm run dev:clean` |
| No diagnostics | `npm run check-ports` |

---

**Problem**: Multiple dev servers with different code
**Cause**: Running `npm run dev` without stopping old servers  
**Fix**: Use `npm run dev:clean` for guaranteed fresh server
**Status**: ✅ Fixed and prevented

