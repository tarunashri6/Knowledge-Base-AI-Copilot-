#!/bin/bash

# ===================================================================
# Knowledge-Base AI Copilot - Start Script (macOS/Linux)
# ===================================================================
# Starts frontend and backend services
# Run: bash start.sh

set -e

echo "🚀 Starting Knowledge-Base AI Copilot..."
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "❌ Error: .env file not found"
    echo "Run: cp .env.example .env"
    exit 1
fi

# Function to handle cleanup on exit
cleanup() {
    echo ""
    echo "⏹️  Stopping services..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null || true
}

trap cleanup EXIT

# Start Backend
echo "📡 Starting Backend (FastAPI)..."
cd backend
source venv/bin/activate
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload &
BACKEND_PID=$!
cd ..

sleep 2
echo "✓ Backend started (PID: $BACKEND_PID)"
echo "  API: http://localhost:8000"
echo "  Docs: http://localhost:8000/docs"
echo ""

# Start Frontend
echo "🎨 Starting Frontend (React + Vite)..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

sleep 2
echo "✓ Frontend started (PID: $FRONTEND_PID)"
echo "  URL: http://localhost:5173"
echo ""

echo "✅ Services running!"
echo ""
echo "⚠️  Make sure Ollama is running in another terminal:"
echo "   ollama serve"
echo ""
echo "📝 Logs will appear below. Press Ctrl+C to stop."
echo ""

# Wait for both processes
wait
