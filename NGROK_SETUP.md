# 🔐 ngrok Setup - Quick Guide

ngrok now requires a free account. Here's how to set it up:

## Step 1: Sign Up (Free)

1. Go to [dashboard.ngrok.com/signup](https://dashboard.ngrok.com/signup)
2. Sign up with email (or GitHub/Google)
3. It's **completely free** for personal use!

## Step 2: Get Your Authtoken

1. After signing up, go to: [dashboard.ngrok.com/get-started/your-authtoken](https://dashboard.ngrok.com/get-started/your-authtoken)
2. Copy your authtoken (looks like: `2abc123def456ghi789jkl012mno345pq_6r7s8t9u0v1w2x3y4z5`)

## Step 3: Configure ngrok

Run this command (replace with your actual token):
```bash
ngrok config add-authtoken YOUR_AUTHTOKEN_HERE
```

## Step 4: Start ngrok

```bash
ngrok http 8000
```

You'll see:
```
Forwarding   https://xxxxx.ngrok-free.app -> http://localhost:8000
```

**That's your public URL!** 🎉

---

## Alternative: Use Cloudflare Tunnel (No Signup Needed!)

If you don't want to sign up for ngrok, I can help you set up Cloudflare Tunnel instead - it's also free and doesn't require signup for basic use!

---

**Once you have your authtoken, run:**
```bash
ngrok config add-authtoken YOUR_TOKEN
ngrok http 8000
```

Then share the URL with your friends!

