#!/bin/bash

# ===================================================================
# Knowledge-Base AI Copilot - Setup Script (macOS/Linux)
# ===================================================================
# This script sets up the complete development environment
# Run: bash setup.sh

set -e  # Exit on any error

echo "🚀 Knowledge-Base AI Copilot - Setup Script"
echo "=============================================="
echo ""

# Check prerequisites
echo "📋 Checking prerequisites..."

if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js 18+ from https://nodejs.org"
    exit 1
fi
echo "✓ Node.js $(node --version) found"

if ! command -v python3 &> /dev/null; then
    echo "❌ Python3 not found. Please install Python 3.10+ from https://python.org"
    exit 1
fi
echo "✓ Python $(python3 --version) found"

# Check for .env file
if [ ! -f .env ]; then
    echo ""
    echo "⚠️  .env file not found. Creating from .env.example..."
    cp .env.example .env
    echo "✓ Created .env file. Edit it with your configuration."
fi

# Frontend setup
echo ""
echo "📦 Setting up Frontend..."
cd frontend

if [ ! -d node_modules ]; then
    echo "Installing dependencies..."
    npm install
else
    echo "Dependencies already installed"
fi

cd ..
echo "✓ Frontend setup complete"

# Backend setup
echo ""
echo "🐍 Setting up Backend..."
cd backend

# Create virtual environment if it doesn't exist
if [ ! -d venv ]; then
    echo "Creating Python virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install dependencies
if [ -f requirements.txt ]; then
    echo "Installing Python dependencies..."
    pip install -q -r requirements.txt
    echo "✓ Dependencies installed"
fi

cd ..
echo "✓ Backend setup complete"

# Database initialization
echo ""
echo "📊 Initializing Database..."
echo "Database will be automatically created on first backend startup"
echo "✓ Database ready"

echo ""
echo "✅ Setup Complete!"
echo ""
echo "📝 Next steps:"
echo "1. Edit .env file with your configuration"
echo "2. Ensure Ollama is running: ollama serve"
echo "3. Run start.sh to launch the application"
echo ""
echo "Commands:"
echo "  ./start.sh          - Start all services"
echo "  ./start-backend.sh  - Start backend only"
echo "  ./start-frontend.sh - Start frontend only"
echo ""
