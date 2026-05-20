#!/bin/bash

# Function to kill all background processes on exit
cleanup() {
    echo "Shutting down all services..."
    kill $(jobs -p)
    exit
}

# Trap SIGINT (Ctrl+C) to run cleanup
trap cleanup SIGINT

echo "🚀 Starting Rescue Connect Services..."

# 1. Start Flask Server (Python)
echo "Starting Flask Server (Port 5001)..."
cd backend/py
./venv/bin/python flask_server.py &
FLASK_PID=$!
cd ../..

# Wait a moment for Flask to initialize
sleep 2

# 2. Start Express Server (Node.js)
echo "Starting Express Server (Port 3000)..."
cd backend/ts
npm run dev &
EXPRESS_PID=$!
cd ../..

# 3. Start Frontend (React)
echo "Starting Frontend (Port 5173)..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo "✅ All services started!"
echo "----------------------------------------"
echo "Flask PID: $FLASK_PID"
echo "Express PID: $EXPRESS_PID"
echo "Frontend PID: $FRONTEND_PID"
echo "----------------------------------------"
echo "Press Ctrl+C to stop all services."

# Wait for all background processes
wait
