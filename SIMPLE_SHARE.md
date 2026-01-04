# 🚀 Easiest Way to Share Your Math Tutor - ngrok (2 Minutes!)

## Why ngrok is the Easiest:

✅ **No code changes** - Your FastAPI app already works!  
✅ **No git/Docker** - Just run two commands  
✅ **Instant public URL** - Share immediately  
✅ **Free tier available** - Perfect for testing  

---

## Step 1: Install ngrok

### Option A: Using Homebrew (macOS)
```bash
brew install ngrok/ngrok/ngrok
```

### Option B: Download from website
1. Go to [ngrok.com](https://ngrok.com)
2. Sign up (free)
3. Download for macOS
4. Unzip and move to `/usr/local/bin/` or add to PATH

### Option C: Using npm (if you have Node.js)
```bash
npm install -g ngrok
```

---

## Step 2: Start Your App

**Terminal 1:**
```bash
cd "/Users/dmukunthu/Documents/Cursor AI Camp"
python3 run.py
```

Wait for: `Uvicorn running on http://0.0.0.0:8000`

---

## Step 3: Create Public URL

**Terminal 2 (new terminal):**
```bash
ngrok http 8000
```

You'll see:
```
Forwarding   https://xxxxx.ngrok-free.app -> http://localhost:8000
```

**That's your public URL!** Share `https://xxxxx.ngrok-free.app` with your friends!

---

## Step 4: Share with Friends!

Your friends can now access:
- **Math Tutor**: `https://xxxxx.ngrok-free.app/math-tutor`
- **Dashboard**: `https://xxxxx.ngrok-free.app/math-tutor-dashboard`

---

## ngrok Free Tier:

- ✅ 1 tunnel at a time
- ✅ Random subdomain (changes each time)
- ✅ Perfect for testing and sharing with friends
- ✅ No credit card needed

---

## Pro Tips:

1. **Keep both terminals open** - ngrok needs to stay running
2. **URL changes each time** - Restart ngrok = new URL
3. **To stop**: Press `Ctrl+C` in both terminals
4. **For permanent URL**: Upgrade to ngrok paid plan (or use Railway/Render)

---

## That's It!

**No git, no Docker, no deployment - just two commands!** 🎉

Your friends can use your math tutor immediately!

