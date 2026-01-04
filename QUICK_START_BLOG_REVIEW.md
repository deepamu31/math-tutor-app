# Quick Start - Blog Review App

## Step 1: Install Dependencies

```bash
pip install -r requirements.txt
```

Or install individually:
```bash
pip install pypdf beautifulsoup4 requests
```

## Step 2: Start the Server

```bash
python run.py
```

Or use the startup script:
```bash
./start_server.sh
```

You should see:
```
🚀 Starting Agentforce Platform...
📝 Blog Review configured with Groq model: gpt-oss-20B
```

## Step 3: Access the App

Open your browser and go to:
```
http://localhost:8000/blog-review-ui
```

## Troubleshooting

### "ERR_NETWORK_IO_SUSPENDED" Error

This means the server stopped (often after computer sleep). 

**Fix:**
1. Stop any existing server processes:
   ```bash
   pkill -f "uvicorn.*main:app"
   ```

2. Restart the server:
   ```bash
   python run.py
   ```

3. Refresh the browser page

### "Failed to fetch" Error

1. **Check if server is running:**
   ```bash
   curl http://localhost:8000/health
   ```
   Should return: `{"status":"healthy",...}`

2. **Check server logs** for errors

3. **Install missing dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

### Server Won't Start

1. **Check for port conflicts:**
   ```bash
   lsof -ti:8000
   ```
   If something is running, kill it:
   ```bash
   kill -9 $(lsof -ti:8000)
   ```

2. **Check Python version:**
   ```bash
   python3 --version  # Should be 3.8+
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

## API Configuration

Make sure you have either:

**Option 1: Groq (Recommended - Free)**
```env
GROQ_API_KEY=gsk_your_key_here
GROQ_MODEL=gpt-oss-20B
```

**Option 2: OpenAI**
```env
OPENAI_API_KEY=sk-your-key-here
OPENAI_MODEL=gpt-4o-mini
```

Add these to your `.env` file in the project root.

## Testing

Once the server is running, test it:

```bash
curl -X POST http://localhost:8000/blog-review/review \
  -H "Content-Type: application/json" \
  -d '{"blog_content": "This is a test blog post with some content to review."}'
```

