# 🚨 SERVER NOT RUNNING - How to Start It

## The Problem
You're seeing `ERR_CONNECTION_REFUSED` because **the server needs to be started manually**.

## ✅ Solution: Start the Server

### Method 1: Simple Script (Easiest)
```bash
./start.sh
```

### Method 2: Direct Command
```bash
python3 run.py
```

### Method 3: Using uvicorn
```bash
uvicorn src.api.main:app --host 0.0.0.0 --port 8000 --reload
```

## 📋 Step-by-Step

1. **Open Terminal** (if not already open)

2. **Navigate to project directory**:
   ```bash
   cd "/Users/dmukunthu/Documents/Cursor AI Camp"
   ```

3. **Start the server**:
   ```bash
   python3 run.py
   ```

4. **Wait for this message**:
   ```
   INFO:     Uvicorn running on http://0.0.0.0:8000
   ```

5. **Open your browser** to: http://localhost:8000/

## ⚠️ Important

- **Keep the terminal window open** - The server runs in that terminal
- **Don't close the terminal** - Closing it stops the server
- **Press Ctrl+C** in the terminal to stop the server when done

## 🔍 Verify It's Working

After starting, you should see:
```
🚀 Starting LinkedIn Blog Generator Agent...
Version: 1.0.0
INFO:     Started server process [XXXXX]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
```

Then test in another terminal:
```bash
curl http://localhost:8000/health
```

Should return: `{"status":"healthy","version":"1.0.0"}`

## 🎯 Quick Copy-Paste

Just run this in your terminal:
```bash
cd "/Users/dmukunthu/Documents/Cursor AI Camp" && python3 run.py
```

Then open http://localhost:8000/ in your browser!


