#!/bin/bash
# Simple server startup script

echo "=========================================="
echo "🚀 LinkedIn Blog Generator - Server Start"
echo "=========================================="
echo ""

# Check .env
if ! grep -q "sk-" .env 2>/dev/null; then
    echo "⚠️  WARNING: .env file doesn't contain a valid OpenAI API key"
    echo "   Please edit .env and add your OPENAI_API_KEY"
    echo ""
    read -p "Press Enter to continue anyway, or Ctrl+C to exit..."
fi

echo "Starting server on http://localhost:8000"
echo "Press Ctrl+C to stop the server"
echo ""
echo "Once running, open: http://localhost:8000/"
echo ""

# Start the server
python3 run.py


