# Deployment Guide for Math Tutor Application

This guide will help you deploy the Math Tutor application online so your friends can access it.

## Quick Deploy Options

### Option 1: Railway (Recommended - Easiest) 🚂

**Railway is the easiest option with a free tier:**

1. **Sign up**: Go to [railway.app](https://railway.app) and sign up with GitHub

2. **Create New Project**:
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Configure Environment Variables**:
   - Go to your project → Variables
   - Add these required variables:
     ```
     GROQ_API_KEY=your-groq-api-key-here
     GROQ_MODEL=llama-3.1-8b-instant
     ```
   - Optional (for other features):
     ```
     OPENAI_API_KEY=your-openai-key
     GOOGLE_API_KEY=your-google-key
     LANGFUSE_PUBLIC_KEY=your-langfuse-public-key
     LANGFUSE_SECRET_KEY=your-langfuse-secret-key
     ```

4. **Deploy**:
   - Railway will automatically detect the Dockerfile
   - The app will deploy and you'll get a URL like: `https://your-app.railway.app`

5. **Share the URL**: Give your friends the Railway URL!

**Railway Free Tier**: 
- $5 free credit monthly
- Perfect for testing and small usage
- Auto-deploys on git push

---

### Option 2: Render (Free Tier Available) 🎨

1. **Sign up**: Go to [render.com](https://render.com) and sign up

2. **Create New Web Service**:
   - Click "New" → "Web Service"
   - Connect your GitHub repository
   - Select the repository

3. **Configure**:
   - **Name**: `math-tutor-app`
   - **Environment**: `Docker`
   - **Region**: Choose closest to you
   - **Branch**: `main` (or your default branch)
   - **Root Directory**: Leave empty
   - **Dockerfile Path**: `Dockerfile`
   - **Docker Context**: `.`

4. **Add Environment Variables**:
   - Click "Environment" tab
   - Add the same variables as Railway (see above)

5. **Deploy**:
   - Click "Create Web Service"
   - Render will build and deploy
   - You'll get a URL like: `https://math-tutor-app.onrender.com`

**Render Free Tier**:
- Free tier available (may spin down after inactivity)
- Auto-deploys on git push
- Custom domain support

---

### Option 3: Fly.io (Great Performance) ✈️

1. **Install Fly CLI**:
   ```bash
   curl -L https://fly.io/install.sh | sh
   ```

2. **Sign up and Login**:
   ```bash
   fly auth signup
   fly auth login
   ```

3. **Deploy**:
   ```bash
   cd "/Users/dmukunthu/Documents/Cursor AI Camp"
   fly launch
   ```
   - Follow the prompts
   - When asked to deploy, say "yes"

4. **Set Environment Variables**:
   ```bash
   fly secrets set GROQ_API_KEY=your-groq-api-key-here
   fly secrets set GROQ_MODEL=llama-3.1-8b-instant
   ```

5. **Get Your URL**:
   ```bash
   fly info
   ```
   - Your app will be at: `https://math-tutor-app.fly.dev`

**Fly.io Free Tier**:
- 3 shared-cpu VMs
- 3GB persistent volumes
- 160GB outbound data transfer

---

## Required Environment Variables

### Required (for Math Tutor):
- `GROQ_API_KEY` - Get from [console.groq.com/keys](https://console.groq.com/keys)
- `GROQ_MODEL` - Set to `llama-3.1-8b-instant` (or another Groq model)

### Optional:
- `OPENAI_API_KEY` - For OpenAI fallback
- `GOOGLE_API_KEY` - For Gemini fallback
- `LANGFUSE_PUBLIC_KEY` - For observability
- `LANGFUSE_SECRET_KEY` - For observability

---

## Testing Your Deployment

Once deployed, test these endpoints:

1. **Health Check**: `https://your-app-url.com/health`
2. **Math Tutor UI**: `https://your-app-url.com/math-tutor`
3. **Math Tutor Dashboard**: `https://your-app-url.com/math-tutor-dashboard`
4. **API**: `https://your-app-url.com/math-tutor/chat`

---

## Updating Your Deployment

All platforms support auto-deployment:

- **Railway/Render**: Push to GitHub → Auto-deploys
- **Fly.io**: Run `fly deploy` after changes

---

## Troubleshooting

### App won't start:
- Check environment variables are set correctly
- Check logs in your platform's dashboard
- Verify `GROQ_API_KEY` is valid

### CORS errors:
- CORS is already configured to allow all origins
- If issues persist, check the platform's proxy settings

### Port issues:
- Railway uses `$PORT` environment variable
- Render/Fly.io use port 8000 by default
- The Dockerfile is configured correctly

### Slow responses:
- Free tiers may have cold starts
- Consider upgrading to paid tier for better performance

---

## Security Notes

1. **API Keys**: Never commit API keys to git
2. **CORS**: Currently allows all origins (`*`) - consider restricting in production
3. **Rate Limiting**: Consider adding rate limiting for production use

---

## Need Help?

- Check platform-specific documentation
- Review application logs in your platform's dashboard
- Verify all environment variables are set correctly

---

## Quick Start Commands

### Railway:
```bash
# Install Railway CLI (optional)
npm i -g @railway/cli

# Login
railway login

# Link project
railway link

# Deploy
railway up
```

### Render:
- Use the web dashboard (no CLI needed)

### Fly.io:
```bash
fly launch
fly secrets set GROQ_API_KEY=your-key
fly deploy
```

---

**Recommended for beginners**: Start with **Railway** - it's the easiest to set up! 🚂

