# 🔧 Fixing "Not Found" Error on Railway

If you're seeing a "Not Found" error when accessing `/math-tutor`, here's how to fix it:

## Quick Fix Steps

### 1. Verify Static Files Are Being Copied

The issue is likely that the static files aren't being found in the Docker container. Let's verify:

1. **Check Railway Logs**:
   - Go to your Railway project
   - Click on your service
   - Go to "Deployments" → Click on the latest deployment
   - Check the logs for any errors about static files

2. **Verify File Structure**:
   The Dockerfile should copy the `static/` directory. Make sure:
   - Your `static/` folder exists in the repo
   - It contains `math_tutor.html`
   - The files are committed to git

### 2. Rebuild and Redeploy

After making sure the files are in git:

```bash
# Commit any changes
git add .
git commit -m "Fix static file paths"
git push
```

Railway will automatically rebuild and redeploy.

### 3. Test the Health Endpoint First

Before testing `/math-tutor`, verify the app is running:

1. Visit: `https://your-app.railway.app/health`
   - Should return: `{"status":"healthy","version":"1.0.0"}`

2. Visit: `https://your-app.railway.app/`
   - Should show API endpoints or index page

### 4. Check Static File Path

The updated code now tries multiple paths to find static files. Check the logs for:
```
✅ Found static directory at: /app/static
```

If you see an error about static directory not found, the files aren't being copied correctly.

## Common Issues and Solutions

### Issue 1: Static Files Not in Git

**Solution**: Make sure `static/` directory is committed:
```bash
git add static/
git commit -m "Add static files"
git push
```

### Issue 2: Docker Build Failing

**Solution**: Check Railway build logs for errors. Common issues:
- Missing files in Docker context
- Build timeout
- Memory issues

### Issue 3: Path Resolution

**Solution**: The code now tries multiple paths. If still failing:
1. Check Railway logs for the path it's trying
2. Verify the Dockerfile is copying files correctly

## Verify Deployment

After redeploying, test these URLs:

1. ✅ Health: `https://your-app.railway.app/health`
2. ✅ Root: `https://your-app.railway.app/`
3. ✅ Math Tutor: `https://your-app.railway.app/math-tutor`
4. ✅ Dashboard: `https://your-app.railway.app/math-tutor-dashboard`

## Still Not Working?

1. **Check Railway Logs**: Look for errors about file paths
2. **Verify Environment Variables**: Make sure `GROQ_API_KEY` is set
3. **Check Build Logs**: Ensure Docker build completed successfully
4. **Test Locally**: Run `python3 run.py` locally to verify it works

## Quick Test Command

You can test if the route exists by checking the API docs:
- Visit: `https://your-app.railway.app/docs`
- Look for `/math-tutor` endpoint in the list

If it's not there, the route isn't being registered, which means the static directory check is failing.

---

**Next Steps**: After fixing, redeploy and test again. The updated code should now find the static files in multiple locations.

