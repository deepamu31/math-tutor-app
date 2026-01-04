# 🚀 Deploy Your Changes to Railway - Quick Guide

Since `/health` works but `/test` doesn't, Railway is running the **old code**. You need to deploy the new code.

## Option 1: If You Have Git Repository

### Step 1: Check if changes are committed
```bash
cd "/Users/dmukunthu/Documents/Cursor AI Camp"
git status
```

### Step 2: Commit and push
```bash
git add .
git commit -m "Fix route registration - add test and debug endpoints"
git push
```

### Step 3: Wait for Railway to deploy
- Railway will automatically detect the push
- Go to Railway dashboard → Your service → Deployments
- Wait for new deployment to complete (2-3 minutes)
- Status should turn green when done

### Step 4: Test again
```
https://your-app.railway.app/test
https://your-app.railway.app/math-tutor
```

---

## Option 2: If You DON'T Have Git Repository

### Step 1: Initialize Git
```bash
cd "/Users/dmukunthu/Documents/Cursor AI Camp"
git init
git add .
git commit -m "Initial commit with math tutor app"
```

### Step 2: Create GitHub Repository
1. Go to [github.com](https://github.com)
2. Click "New repository"
3. Name it (e.g., `math-tutor-app`)
4. Don't initialize with README
5. Click "Create repository"

### Step 3: Connect and Push
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### Step 4: Connect to Railway
1. Go to [railway.app](https://railway.app)
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Choose your repository
5. Railway will auto-deploy

### Step 5: Set Environment Variables
In Railway → Your service → Variables:
- `GROQ_API_KEY` = your Groq API key
- `GROQ_MODEL` = `llama-3.1-8b-instant`

---

## Option 3: Force Redeploy on Railway (If Already Connected)

If your code is already connected to Railway:

1. Go to Railway dashboard
2. Click on your service
3. Go to "Settings"
4. Scroll to "Redeploy" section
5. Click "Redeploy" button

This will rebuild and redeploy with the latest code from your connected repository.

---

## Verify Deployment

After deploying, test these endpoints:

1. ✅ `/health` - Should work (already working)
2. ✅ `/test` - Should return JSON with "Routes are working!"
3. ✅ `/debug/static` - Should show static file info
4. ✅ `/math-tutor` - Should load the math tutor UI

---

## Quick Check: What Version is Deployed?

Visit:
```
https://your-app.railway.app/docs
```

Look for `/test` in the list of endpoints:
- ✅ If you see `/test` → New code is deployed
- ❌ If you don't see `/test` → Old code is still running

---

## Still Not Working?

1. **Check Railway Logs**: Look for errors during startup
2. **Check Build Logs**: Make sure Docker build succeeded
3. **Verify Git Push**: Make sure code was actually pushed
4. **Wait Longer**: Sometimes Railway takes 3-5 minutes to deploy

---

**Most Important**: Make sure your code is in git and pushed to the repository that Railway is connected to!

