@echo off
REM ===================================================================
REM Knowledge-Base AI Copilot - Start Frontend Only (Windows)
REM ===================================================================
REM Run: start-frontend.bat

echo.
echo 🎨 Starting Frontend (React + Vite)...
echo.

cd frontend

if not exist node_modules (
    echo ❌ Dependencies not installed
    echo Run: setup.bat
    exit /b 1
)

echo 🚀 Frontend starting on http://localhost:5173
echo.

REM Start Vite development server
call npm run dev

pause
