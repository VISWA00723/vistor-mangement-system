#!/bin/bash

echo ""
echo "========================================"
echo "Visitor Management System Startup"
echo "========================================"
echo ""

# Start backend
echo "Starting backend server on http://localhost:8000..."
cd backend

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install dependencies
if [ ! -f "venv/pyvenv.cfg" ]; then
    echo "Installing backend dependencies..."
    pip install -r requirements.txt
fi

echo "Starting FastAPI server..."
python main.py &
BACKEND_PID=$!

sleep 3

# Start frontend
cd ../frontend

echo ""
echo "Checking if frontend dependencies are installed..."
if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
fi

echo "Starting React frontend on http://localhost:3000..."
npm start &
FRONTEND_PID=$!

echo ""
echo "========================================"
echo "Both servers are starting!"
echo "Backend: http://localhost:8000"
echo "Frontend: http://localhost:3000"
echo "========================================"
echo ""

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
