#!/bin/bash
# Simple script to run Gradio math tutor

cd "/Users/dmukunthu/Documents/Cursor AI Camp"

# Kill any existing instance
lsof -ti:7860 | xargs kill -9 2>/dev/null
sleep 1

# Run the app
echo "🚀 Starting Math Tutor Gradio app..."
echo "📝 Watch for the public URL below!"
echo ""
python3 math_tutor_gradio.py

