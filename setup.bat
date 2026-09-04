@echo off
REM ===================================================================
REM Knowledge-Base AI Copilot - Setup Script (Windows)
REM ===================================================================
REM This script sets up the complete development environment
REM Run: setup.bat

echo.
echo 🚀 Knowledge-Base AI Copilot - Setup Script
echo =============================================
echo.

REM Check prerequisites
echo 📋 Checking prerequisites...

where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js not found. Please install Node.js 18+ from https://nodejs.org
    exit /b 1
)
for /f "tokens=*" %%i in ('node --version') do echo ✓ Node.js %%i found

where python >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Python not found. Please install Python 3.10+ from https://python.org
    exit /b 1
)
for /f "tokens=*" %%i in ('python --version') do echo ✓ Python %%i found

REM Check for .env file
if not exist .env (
    echo.
    echo ⚠️  .env file not found. Creating from .env.example...
    copy .env.example .env
    echo ✓ Created .env file. Edit it with your configuration.
)

REM Frontend setup
echo.
echo 📦 Setting up Frontend...
cd frontend

if not exist node_modules (
    echo Installing dependencies...
    call npm install
) else (
    echo Dependencies already installed
)

cd ..
echo ✓ Frontend setup complete

REM Backend setup
echo.
echo 🐍 Setting up Backend...
cd backend

if not exist venv (
    echo Creating Python virtual environment...
    python -m venv venv
)

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Install dependencies
if exist requirements.txt (
    echo Installing Python dependencies...
    pip install -q -r requirements.txt
    echo ✓ Dependencies installed
)

cd ..
echo ✓ Backend setup complete

REM Database initialization
echo.
echo 📊 Initializing Database...
echo Database will be automatically created on first backend startup
echo ✓ Database ready

echo.
echo ✅ Setup Complete!
echo.
echo 📝 Next steps:
echo 1. Edit .env file with your configuration
echo 2. Ensure Ollama is running: ollama serve
echo 3. Run start.bat to launch the application
echo.
echo Commands:
echo   start.bat          - Start all services
echo   start-backend.bat  - Start backend only
echo   start-frontend.bat - Start frontend only
echo.
pause
