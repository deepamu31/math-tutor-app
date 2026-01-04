# ✅ Deployment Checklist

Use this checklist to ensure your deployment is ready!

## Pre-Deployment

- [ ] **Get Groq API Key**
  - [ ] Sign up at [console.groq.com](https://console.groq.com)
  - [ ] Create API key
  - [ ] Copy the key (you'll need it)

- [ ] **Code is Ready**
  - [ ] All files committed to git
  - [ ] Pushed to GitHub/GitLab
  - [ ] Tested locally (`python3 run.py`)

## Deployment Platform Setup

### Railway (Recommended)
- [ ] Signed up at [railway.app](https://railway.app)
- [ ] Created new project
- [ ] Connected GitHub repository
- [ ] Added environment variables:
  - [ ] `GROQ_API_KEY`
  - [ ] `GROQ_MODEL=llama-3.1-8b-instant`
- [ ] Generated domain
- [ ] Tested health endpoint: `https://your-app.railway.app/health`

### OR Render
- [ ] Signed up at [render.com](https://render.com)
- [ ] Created web service
- [ ] Connected repository
- [ ] Set environment variables
- [ ] Deployed successfully

### OR Fly.io
- [ ] Installed Fly CLI
- [ ] Logged in (`fly auth login`)
- [ ] Ran `fly launch`
- [ ] Set secrets (`fly secrets set`)
- [ ] Deployed (`fly deploy`)

## Post-Deployment Testing

- [ ] **Health Check**: Visit `/health` endpoint
- [ ] **Math Tutor UI**: Visit `/math-tutor` - should load
- [ ] **Dashboard**: Visit `/math-tutor-dashboard` - should load
- [ ] **API Test**: Try sending a message via `/math-tutor/chat`
- [ ] **Test with Friends**: Share URL and have them test

## Troubleshooting

If something doesn't work:

1. **Check Logs**
   - Railway: Project → Deployments → View Logs
   - Render: Logs tab
   - Fly.io: `fly logs`

2. **Verify Environment Variables**
   - Make sure `GROQ_API_KEY` is set correctly
   - Check for typos

3. **Check Port Configuration**
   - Railway uses `$PORT` (auto-set)
   - Render/Fly.io use port 8000

4. **Verify Build**
   - Check if Docker build succeeded
   - Look for errors in build logs

## Sharing with Friends

- [ ] Share the main URL: `https://your-app.railway.app/math-tutor`
- [ ] Share dashboard URL: `https://your-app.railway.app/math-tutor-dashboard`
- [ ] Let them know it's a math tutor for high school (Algebra through Calculus)

## Monitoring

- [ ] Check Railway/Render/Fly.io dashboard for usage
- [ ] Monitor API usage in Groq dashboard
- [ ] Check application logs periodically

---

**Need Help?** Check `DEPLOYMENT.md` for detailed instructions!

