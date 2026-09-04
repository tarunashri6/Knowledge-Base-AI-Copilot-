@echo off
REM ===================================================================
REM Knowledge-Base AI Copilot - Start Backend Only (Windows)
REM ===================================================================
REM Run: start-backend.bat

setlocal enabledelayedexpansion

echo.
echo 📡 Starting Backend (FastAPI)...
echo.

cd backend

if not exist venv (
    echo ❌ Virtual environment not found
    echo Run: setup.bat
    exit /b 1
)

REM Activate virtual environment
call venv\Scripts\activate.bat

echo 🚀 Backend starting on http://localhost:8000
echo 📚 API Documentation: http://localhost:8000/docs
echo.

REM Start Uvicorn server with reload for development
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload

pause
