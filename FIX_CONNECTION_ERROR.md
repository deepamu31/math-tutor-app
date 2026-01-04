# 🔧 Quick Fix: ERR_CONNECTION_REFUSED

## The Problem
You're seeing "ERR_CONNECTION_REFUSED" because **the server is not running**.

## ✅ Quick Solution (3 Steps)

### Step 1: Create Environment File
```bash
cd "/Users/dmukunthu/Documents/Cursor AI Camp"
cp .env.example .env
```

Then edit `.env` and add your OpenAI API key:
```env
OPENAI_API_KEY=sk-your-actual-key-here
```

### Step 2: Install Dependencies (if not done)
```bash
pip3 install -r requirements.txt
```

### Step 3: Start the Server

**Easy way** (using the startup script):
```bash
./start_server.sh
```

**Or manually**:
```bash
python3 run.py
```

**Or with uvicorn directly**:
```bash
uvicorn src.api.main:app --host 0.0.0.0 --port 8000 --reload
```

### Step 4: Open Your Browser

Once you see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

Open: **http://localhost:8000/**

## 🎯 What You Should See

When the server starts successfully, you'll see:
```
🚀 Starting LinkedIn Blog Generator Agent...
Version: 1.0.0
INFO:     Started server process [XXXXX]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
```

## ⚠️ Common Issues

### "Module not found"
→ Run: `pip3 install -r requirements.txt`

### "OPENAI_API_KEY not set"
→ Create `.env` file and add your key

### "Port 8000 already in use"
→ Kill the process using port 8000, or use a different port:
```bash
uvicorn src.api.main:app --host 0.0.0.0 --port 8001
```

### Python version
Your system has Python 3.9.6. The project recommends 3.11+, but 3.9 should work. If you encounter issues, consider upgrading Python.

## 🆘 Still Stuck?

1. Check the terminal for error messages
2. Verify you're in the correct directory
3. Make sure port 8000 is not blocked
4. See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for more help


