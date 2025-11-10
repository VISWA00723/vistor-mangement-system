@echo off
echo.
echo ========================================
echo Visitor Management System Startup
echo ========================================
echo.

echo Checking if backend dependencies are installed...
cd backend
if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
    call venv\Scripts\activate.bat
    echo Installing backend dependencies...
    pip install -r requirements.txt
) else (
    call venv\Scripts\activate.bat
)

echo.
echo Starting backend server on http://localhost:8000...
echo Press Ctrl+C to stop the backend
start cmd /k "cd backend && python main.py"

timeout /t 3

cd ..
cd frontend

echo.
echo Checking if frontend dependencies are installed...
if not exist "node_modules" (
    echo Installing frontend dependencies...
    call npm install
)

echo.
echo Starting frontend on http://localhost:3000...
echo The browser will open automatically
start cmd /k "npm start"

echo.
echo ========================================
echo Both servers are starting!
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
echo ========================================
echo.
