# Blog Review App - Troubleshooting Guide

## "Failed to fetch" Error

This is the most common error. Follow these steps:

### Step 1: Install Dependencies

The error often occurs because required Python packages are not installed:

```bash
pip install -r requirements.txt
```

Or install individually:
```bash
pip install pypdf beautifulsoup4 requests
```

**Verify installation:**
```bash
python3 -c "import bs4; import pypdf; import requests; print('✅ All dependencies installed')"
```

### Step 2: Restart the Server

After installing dependencies, **restart the server**:

```bash
# Stop the current server (Ctrl+C)
# Then restart:
python run.py
```

Or:
```bash
./stop_server.sh
./start_server.sh
```

### Step 3: Verify Server is Running

Check if the server is accessible:

```bash
curl http://localhost:8000/health
```

You should see:
```json
{"status":"healthy","version":"..."}
```

### Step 4: Check Server Logs

Look at the terminal where the server is running. You should see:

**Good signs:**
- `📝 Blog Review configured with Groq model: gpt-oss-20B`
- `🚀 Starting Agentforce Platform...`
- No import errors

**Bad signs:**
- `ModuleNotFoundError: No module named 'bs4'`
- `ModuleNotFoundError: No module named 'pypdf'`
- `ImportError` messages

### Step 5: Test the API Directly

Test the endpoint using curl:

```bash
curl -X POST http://localhost:8000/blog-review/review \
  -H "Content-Type: application/json" \
  -d '{"blog_content": "This is a test blog post. It has some content to review."}'
```

If this works, the API is fine and the issue is with the frontend connection.

### Step 6: Check Browser Console

1. Open the blog review UI: http://localhost:8000/blog-review-ui
2. Open browser developer tools (F12)
3. Go to the Console tab
4. Try submitting a review
5. Look for error messages

Common console errors:
- `Failed to fetch` - Server not running or wrong URL
- `CORS error` - Shouldn't happen (CORS is configured)
- `404 Not Found` - Endpoint not registered

### Step 7: Verify Route Registration

Check if the blog review routes are registered:

1. Open http://localhost:8000/docs
2. Look for "blog-review" section
3. You should see:
   - `POST /blog-review/review`
   - `POST /blog-review/review-pdf`
   - `GET /blog-review/health`

If these are missing, the router wasn't registered. Check `src/api/main.py` to ensure:
```python
from .blog_review_api import router as blog_review_router
app.include_router(blog_review_router)
```

## Quick Fix Checklist

- [ ] Installed dependencies: `pip install -r requirements.txt`
- [ ] Restarted server after installing dependencies
- [ ] Server is running (check `curl http://localhost:8000/health`)
- [ ] No import errors in server logs
- [ ] API endpoints visible at http://localhost:8000/docs
- [ ] Browser console shows no CORS errors
- [ ] Using correct URL: http://localhost:8000/blog-review-ui

## Still Not Working?

1. **Check Python version**: Requires Python 3.8+
   ```bash
   python3 --version
   ```

2. **Check virtual environment**: Make sure you're in the correct environment
   ```bash
   which python3
   pip list | grep beautifulsoup4
   ```

3. **Reinstall dependencies**:
   ```bash
   pip uninstall pypdf beautifulsoup4 requests -y
   pip install pypdf beautifulsoup4 requests
   ```

4. **Check file permissions**: Make sure all files are readable
   ```bash
   ls -la src/agent/blog_review_*.py
   ```

5. **Try a different port**: If port 8000 is in use
   ```bash
   # Edit run.py to use port 8001
   uvicorn.run("src.api.main:app", host="0.0.0.0", port=8001, reload=True)
   ```

## Getting Help

If none of these steps work:

1. Share the full error message from:
   - Browser console
   - Server logs
   - Terminal output

2. Include:
   - Python version: `python3 --version`
   - Installed packages: `pip list | grep -E "(pypdf|beautifulsoup4|requests)"`
   - Server startup logs

