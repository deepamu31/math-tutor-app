# 🔑 API Key Setup Required

## ⚠️ Important: OpenAI API Key Needed

Your `.env` file currently has a placeholder API key. You need to add your actual OpenAI API key for the blog generator to work.

## Steps to Fix

### 1. Get Your OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Sign in or create an account
3. Click "Create new secret key"
4. Copy the key (it starts with `sk-`)

### 2. Update Your .env File

```bash
# Open the .env file
nano .env
# or
open -e .env
```

### 3. Replace the Placeholder

Change this:
```env
OPENAI_API_KEY=your_key_here
```

To this (with your actual key):
```env
OPENAI_API_KEY=sk-proj-...your-actual-key...
```

### 4. Restart the Server

After updating the key, restart the server:

```bash
./stop_server.sh
./start_server_background.sh
```

## Verify It's Working

After setting the key and restarting, try generating a blog again. You should see:
- ✅ Blog content generated
- ✅ Summary with hashtags
- ✅ No authentication errors

## Troubleshooting

**Error: "OpenAI API authentication failed"**
- Check that your API key is correct
- Make sure there are no extra spaces in the .env file
- Verify the key starts with `sk-`

**Error: "Insufficient quota"**
- Your OpenAI account may need credits
- Check your usage at https://platform.openai.com/usage

**Still having issues?**
- Check server logs: `tail -f server.log`
- Verify the key is loaded: The server should not show "WARNING: OPENAI_API_KEY not set" on startup


