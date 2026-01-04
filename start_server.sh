#!/bin/bash
# Startup script for LinkedIn Blog Generator Agent

echo "🚀 Starting LinkedIn Blog Generator Agent..."
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found. Creating from template..."
    if [ -f .env.example ]; then
        cp .env.example .env
        echo "✅ Created .env file"
        echo ""
        echo "⚠️  IMPORTANT: Please edit .env and add your OPENAI_API_KEY"
        echo "   Then run this script again."
        echo ""
        read -p "Press Enter to open .env in editor, or Ctrl+C to exit..."
        ${EDITOR:-nano} .env
    else
        echo "❌ .env.example not found. Please create .env manually."
        exit 1
    fi
fi

# Check if dependencies are installed
echo "📦 Checking dependencies..."
if ! python3 -c "import fastapi" 2>/dev/null; then
    echo "⚠️  Dependencies not installed. Installing..."
    pip3 install -r requirements.txt
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install dependencies"
        exit 1
    fi
    echo "✅ Dependencies installed"
else
    echo "✅ Dependencies OK"
fi

echo ""
echo "🌐 Starting server on http://localhost:8000"
echo "   Press Ctrl+C to stop"
echo ""

# Start the server
python3 run.py


