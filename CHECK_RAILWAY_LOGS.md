# 🔍 How to Check Railway Logs

Since `/debug/static` is also returning "Not Found", the routes might not be deployed yet or there's a startup error.

## Step 1: Verify Code is Pushed

```bash
cd "/Users/dmukunthu/Documents/Cursor AI Camp"
git status
git log --oneline -5
```

Make sure your latest changes are committed and pushed.

## Step 2: Check Railway Deployment Status

1. Go to [railway.app](https://railway.app)
2. Click on your project
3. Click on your service
4. Go to "Deployments" tab
5. Check the latest deployment:
   - Is it "Active" (green)?
   - When was it last deployed?
   - Does the timestamp match when you pushed?

## Step 3: Check Railway Logs

1. In Railway, go to your service
2. Click on "Logs" tab (or "View Logs")
3. Look for:
   - `✅ Found static directory at: /app/static`
   - `✅ Mounted static files from: /app/static`
   - Any errors about imports or startup
   - Any Python tracebacks

## Step 4: Test Simple Endpoints

Try these in order:

1. **Health endpoint** (should always work):
   ```
   https://your-app.railway.app/health
   ```
   Expected: `{"status":"healthy","version":"1.0.0"}`

2. **Test route** (new simple route):
   ```
   https://your-app.railway.app/test
   ```
   Expected: JSON with message "Routes are working!"

3. **Debug route**:
   ```
   https://your-app.railway.app/debug/static
   ```
   Expected: JSON with static directory info

4. **Math tutor route**:
   ```
   https://your-app.railway.app/math-tutor
   ```

## Step 5: Force Redeploy

If the deployment is old:

1. In Railway, go to your service
2. Click "Settings"
3. Scroll down to "Redeploy"
4. Click "Redeploy" to force a new deployment

Or push a new commit:
```bash
git commit --allow-empty -m "Force redeploy"
git push
```

## Step 6: Check Build Logs

1. In Railway, go to your deployment
2. Click on the deployment
3. Check "Build" logs for:
   - `✅ Static files verified`
   - `✅ Math tutor file found`
   - Any Docker build errors

## Common Issues

### Issue: Health endpoint works but others don't

**Solution**: Routes might not be registered. Check logs for import errors.

### Issue: All endpoints return 404

**Solution**: 
- App might not be starting
- Check logs for Python errors
- Verify environment variables are set

### Issue: Build succeeds but app crashes

**Solution**: 
- Check runtime logs (not build logs)
- Look for Python tracebacks
- Verify `GROQ_API_KEY` is set

## What to Look For in Logs

✅ **Good signs:**
```
✅ Found static directory at: /app/static
✅ Mounted static files from: /app/static
🚀 Starting Agentforce Platform...
```

❌ **Bad signs:**
```
⚠️ Static directory not found
Error: ...
Traceback (most recent call last):
ModuleNotFoundError: ...
```

## Next Steps

1. **Check `/health`** - If this works, the app is running
2. **Check `/test`** - If this works, routes are registered
3. **Check Railway logs** - Look for the debug messages
4. **Share the logs** - If still stuck, share what you see in logs

---

**Most likely issue**: The code changes haven't been deployed yet. Make sure you've committed and pushed, and Railway has finished deploying!

