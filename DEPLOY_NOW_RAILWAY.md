# 🚀 Deploy to Railway - Step by Step (5 Minutes!)

## Prerequisites
- GitHub account (free)
- Railway account (free, sign up with GitHub)

## Step 1: Initialize Git (if needed)

```bash
cd "/Users/dmukunthu/Documents/Cursor AI Camp"

# Check if git is initialized
git status

# If not initialized, run:
git init
git add .
git commit -m "Math Tutor app - ready for deployment"
```

## Step 2: Push to GitHub

### Option A: Create New Repository on GitHub

1. Go to [github.com/new](https://github.com/new)
2. Name it: `math-tutor-app` (or any name)
3. **Don't** initialize with README
4. Click "Create repository"
5. Copy the repository URL (e.g., `https://github.com/yourusername/math-tutor-app.git`)

### Option B: Use Existing Repository

If you already have a GitHub repo, use that URL.

### Push Your Code

```bash
# Add your GitHub repo as remote
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Or if remote already exists, update it:
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 3: Deploy on Railway

1. **Go to Railway**: [railway.app](https://railway.app)
2. **Sign up/Login**: Click "Login with GitHub"
3. **New Project**: 
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
4. **Railway Auto-Detects**: 
   - It will automatically detect your `Dockerfile` and `railway.json`
   - Click "Deploy" (or it auto-deploys)
5. **Add Environment Variables**:
   - Click on your project
   - Go to "Variables" tab
   - Click "New Variable"
   - Add these one by one:
     ```
     GROQ_API_KEY = your-groq-api-key-here
     GROQ_MODEL = llama-3.1-8b-instant
     PORT = 8000
     ```
   - Click "Add" for each
6. **Wait for Deployment**: 
   - Railway will build and deploy (takes 2-5 minutes)
   - Watch the logs in the "Deployments" tab
7. **Get Your URL**:
   - Go to "Settings" tab
   - Under "Domains", you'll see your URL
   - Or click "Generate Domain" to get a custom URL
   - Your URL will be like: `https://math-tutor-app-production.up.railway.app`

## Step 4: Test Your Deployment

Once deployed, test these URLs:
- Health: `https://your-app.railway.app/health`
- Math Tutor: `https://your-app.railway.app/math-tutor`
- Dashboard: `https://your-app.railway.app/math-tutor-dashboard`

## Step 5: Share with Friends! 🎉

Your app is now live 24/7! Share:
- **Math Tutor**: `https://your-app.railway.app/math-tutor`
- **Dashboard**: `https://your-app.railway.app/math-tutor-dashboard`

## 🔄 Automatic Updates

Every time you push to GitHub:
```bash
git add .
git commit -m "Update app"
git push
```

Railway will automatically redeploy! No manual steps needed.

## 💰 Free Tier

Railway gives you $5/month free credit, which is plenty for a small app like this.

## 🆘 Troubleshooting

### Build Fails?
- Check the "Deployments" tab → Click on failed deployment → View logs
- Common issues:
  - Missing environment variables → Add them in "Variables" tab
  - Dockerfile issues → Check that `Dockerfile` is in root directory
  - Static files missing → Check that `static/` directory exists

### App Not Responding?
- Check "Metrics" tab for resource usage
- Check "Logs" tab for errors
- Verify environment variables are set correctly

### Need Help?
- Railway docs: [docs.railway.app](https://docs.railway.app)
- Railway Discord: [discord.gg/railway](https://discord.gg/railway)

---

**That's it! Your app is now in the cloud! ☁️**

