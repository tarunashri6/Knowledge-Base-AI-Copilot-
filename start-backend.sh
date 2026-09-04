#!/bin/bash

# ===================================================================
# Knowledge-Base AI Copilot - Start Backend Only (macOS/Linux)
# ===================================================================
# Run: bash start-backend.sh

set -e

echo "📡 Starting Backend (FastAPI)..."
echo ""

cd backend

# Activate virtual environment
if [ ! -d venv ]; then
    echo "❌ Virtual environment not found"
    echo "Run: bash setup.sh"
    exit 1
fi

source venv/bin/activate

echo "🚀 Backend starting on http://localhost:8000"
echo "📚 API Documentation: http://localhost:8000/docs"
echo ""

# Start Uvicorn server with reload for development
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
