# Troubleshooting Guide

## ❌ ERR_CONNECTION_REFUSED Error

This error means the FastAPI server is not running. Follow these steps:

### Step 1: Check Prerequisites

1. **Verify Python is installed**:
   ```bash
   python --version
   # Should show Python 3.11 or higher
   ```

2. **Check if dependencies are installed**:
   ```bash
   pip list | grep -E "(fastapi|uvicorn|langgraph)"
   ```

### Step 2: Set Up Environment

1. **Create `.env` file** (if it doesn't exist):
   ```bash
   cp .env.example .env
   ```

2. **Add your OpenAI API key** to `.env`:
   ```env
   OPENAI_API_KEY=sk-your-actual-key-here
   ```

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 4: Start the Server

**Option A: Using the run script** (Easiest)
```bash
python run.py
```

**Option B: Using uvicorn directly**
```bash
uvicorn src.api.main:app --host 0.0.0.0 --port 8000 --reload
```

**Option C: Using Docker**
```bash
docker-compose up --build
```

### Step 5: Verify Server is Running

You should see output like:
```
🚀 Starting LinkedIn Blog Generator Agent...
Version: 1.0.0
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### Step 6: Access the UI

Once the server is running, open:
- **Web UI**: http://localhost:8000/
- **API Docs**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/health

## 🔍 Common Issues

### Issue: "Module not found" errors

**Solution**: Install dependencies
```bash
pip install -r requirements.txt
```

### Issue: "OPENAI_API_KEY not set" warning

**Solution**: 
1. Create `.env` file: `cp .env.example .env`
2. Add your key: `OPENAI_API_KEY=sk-...`
3. Restart the server

### Issue: Port 8000 already in use

**Solution**: 
1. Find what's using the port:
   ```bash
   lsof -i :8000
   # or on Windows: netstat -ano | findstr :8000
   ```
2. Kill the process or use a different port:
   ```bash
   uvicorn src.api.main:app --host 0.0.0.0 --port 8001
   ```

### Issue: Import errors

**Solution**: Make sure you're in the project root directory:
```bash
cd "/Users/dmukunthu/Documents/Cursor AI Camp"
python run.py
```

### Issue: Static files not found

**Solution**: Ensure the `static/` directory exists:
```bash
ls -la static/
# Should show: index.html, style.css, script.js
```

## ✅ Quick Test

Run this to verify everything works:
```bash
# 1. Start server (in one terminal)
python run.py

# 2. Test health endpoint (in another terminal)
curl http://localhost:8000/health

# Should return: {"status":"healthy","version":"1.0.0"}
```

## 🆘 Still Having Issues?

1. Check the terminal output for error messages
2. Verify all files are in the correct locations
3. Ensure Python 3.11+ is installed
4. Check that port 8000 is not blocked by firewall


