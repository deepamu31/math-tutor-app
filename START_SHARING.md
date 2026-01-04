# 🚀 Start Sharing Your Math Tutor - Next Steps!

## ✅ ngrok is Installed!

Now follow these simple steps:

---

## Step 1: Start Your App

**Open Terminal 1:**
```bash
cd "/Users/dmukunthu/Documents/Cursor AI Camp"
python3 run.py
```

Wait for: `Uvicorn running on http://0.0.0.0:8000`

**Keep this terminal open!**

---

## Step 2: Create Public URL

**Open Terminal 2 (new terminal window):**
```bash
ngrok http 8000
```

You'll see output like:
```
Session Status                online
Account                       Your Name (Plan: Free)
Version                       3.x.x
Region                        United States (us)
Latency                       -
Web Interface                 http://127.0.0.1:4040
Forwarding                    https://xxxxx.ngrok-free.app -> http://localhost:8000

Connections                   ttl     opn     rt1     rt5     p50     p90
                              0       0       0.00    0.00    0.00    0.00
```

**Copy the "Forwarding" URL!** That's your public link!

---

## Step 3: Share with Friends! 🎉

Your friends can now access:

- **Math Tutor**: `https://xxxxx.ngrok-free.app/math-tutor`
- **Dashboard**: `https://xxxxx.ngrok-free.app/math-tutor-dashboard`
- **Health Check**: `https://xxxxx.ngrok-free.app/health`

**Just send them the URL!** No installation needed on their end.

---

## Important Notes:

1. **Keep both terminals open** - Both `python3 run.py` and `ngrok http 8000` need to stay running
2. **URL changes each time** - When you restart ngrok, you get a new URL
3. **Free tier limits** - ngrok free tier is perfect for sharing with friends
4. **To stop**: Press `Ctrl+C` in both terminals

---

## Quick Test:

Before sharing, test locally:
1. Open: `http://localhost:8000/math-tutor`
2. Make sure it works
3. Then start ngrok and share the public URL

---

## That's It!

**You're ready to share!** Just run the two commands above and share the ngrok URL! 🎉

