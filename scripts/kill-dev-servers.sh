#!/bin/bash

# Kill all Vite dev servers
echo "🔍 Searching for dev servers on ports 3000-3001..."

# Find and kill processes on ports 3000 and 3001
for port in 3000 3001; do
  pid=$(lsof -ti :$port 2>/dev/null)
  if [ ! -z "$pid" ]; then
    echo "❌ Killing process $pid on port $port"
    kill -9 $pid 2>/dev/null
    echo "✅ Port $port is now free"
  else
    echo "✓ Port $port is already free"
  fi
done

echo ""
echo "✨ All dev servers stopped. Safe to run 'npm run dev' now."
