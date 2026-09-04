#!/bin/bash

# ===================================================================
# Knowledge-Base AI Copilot - Start Frontend Only (macOS/Linux)
# ===================================================================
# Run: bash start-frontend.sh

set -e

echo "🎨 Starting Frontend (React + Vite)..."
echo ""

cd frontend

if [ ! -d node_modules ]; then
    echo "❌ Dependencies not installed"
    echo "Run: bash setup.sh"
    exit 1
fi

echo "🚀 Frontend starting on http://localhost:5173"
echo ""

# Start Vite development server
npm run dev
