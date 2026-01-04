# 🚀 Quick Deploy Guide - Get Your Math Tutor Online in 5 Minutes!

## Easiest Way: Railway (Recommended)

### Step 1: Get Your Groq API Key
1. Go to [console.groq.com/keys](https://console.groq.com/keys)
2. Sign up/login
3. Create a new API key
4. Copy it (you'll need it in Step 3)

### Step 2: Push to GitHub
```bash
cd "/Users/dmukunthu/Documents/Cursor AI Camp"
git init  # if not already a git repo
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### Step 3: Deploy on Railway
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Go to "Variables" tab
6. Add these variables:
   - `GROQ_API_KEY` = (paste your key from Step 1)
   - `GROQ_MODEL` = `llama-3.1-8b-instant`
7. Wait for deployment (2-3 minutes)
8. Click on your service → "Settings" → "Generate Domain"
9. **Share the URL with your friends!** 🎉

### That's it! Your app is live!

**Your friends can now access:**
- Math Tutor: `https://your-app.railway.app/math-tutor`
- Dashboard: `https://your-app.railway.app/math-tutor-dashboard`

---

## Alternative: Render (Also Free)

1. Go to [render.com](https://render.com)
2. Sign up with GitHub
3. Click "New" → "Web Service"
4. Connect your repository
5. Settings:
   - Name: `math-tutor-app`
   - Environment: `Docker`
   - Build Command: (leave empty)
   - Start Command: (leave empty)
6. Add Environment Variables:
   - `GROQ_API_KEY` = your key
   - `GROQ_MODEL` = `llama-3.1-8b-instant`
7. Click "Create Web Service"
8. Wait for deployment
9. Get your URL from the dashboard

---

## Need Help?

- Check `DEPLOYMENT.md` for detailed instructions
- Railway has great docs: [docs.railway.app](https://docs.railway.app)
- Render docs: [render.com/docs](https://render.com/docs)

---

**Pro Tip**: Railway gives you $5 free credit monthly - perfect for testing! 🚂

