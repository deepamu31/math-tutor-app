# 🚀 START HERE - Get the Server Running

## ✅ Dependencies Installed!

All required packages have been installed. Now you just need to:

## Step 1: Add Your OpenAI API Key

Edit the `.env` file and add your actual OpenAI API key:

```bash
# Open the .env file
nano .env
# or
open -e .env
```

Replace `your_key_here` with your actual OpenAI API key:
```env
OPENAI_API_KEY=sk-proj-...your-actual-key...
```

**Get your key from**: https://platform.openai.com/api-keys

## Step 2: Start the Server

Open a terminal in this directory and run:

```bash
python3 run.py
```

**OR** use the startup script:
```bash
./start_server.sh
```

## Step 3: Open Your Browser

Once you see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

Open: **http://localhost:8000/**

## 🎯 Quick Commands

```bash
# Start server
python3 run.py

# Check if server is running
curl http://localhost:8000/health

# Stop server
# Press Ctrl+C in the terminal where it's running
```

## ⚠️ Important Notes

- The server must be running for the UI to work
- Keep the terminal window open while using the UI
- If you see errors, check the terminal output
- Make sure port 8000 is not blocked by firewall

## 🆘 Still Having Issues?

See [FIX_CONNECTION_ERROR.md](FIX_CONNECTION_ERROR.md) for detailed troubleshooting.


