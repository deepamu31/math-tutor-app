#!/bin/bash
# Start server in background

cd "/Users/dmukunthu/Documents/Cursor AI Camp"

# Kill any existing server on port 8000
lsof -ti:8000 | xargs kill -9 2>/dev/null

# Start server in background
nohup python3 run.py > server.log 2>&1 &

# Get the process ID
SERVER_PID=$!

# Wait a moment for server to start
sleep 3

# Check if server is running
if ps -p $SERVER_PID > /dev/null; then
    echo "✅ Server started successfully!"
    echo "   PID: $SERVER_PID"
    echo "   URL: http://localhost:8000/"
    echo "   Log: server.log"
    echo ""
    echo "To stop: kill $SERVER_PID"
    echo "Or: ./stop_server.sh"
else
    echo "❌ Server failed to start. Check server.log for errors."
    cat server.log
fi


