# 🔧 Troubleshooting Deployment "Not Found" Error

If you're still seeing "Not Found" after deploying, follow these steps:

## Step 1: Check Railway Logs

1. Go to your Railway project dashboard
2. Click on your service
3. Go to "Deployments" → Click the latest deployment
4. Check the logs for:
   - `✅ Found static directory at: /app/static`
   - `✅ Mounted static files from: /app/static`
   - Any errors about static files

## Step 2: Test Debug Endpoint

After deploying, visit:
```
https://your-app.railway.app/debug/static
```

This will show you:
- Where the static directory is (or if it's found)
- Current working directory
- Whether math_tutor.html exists
- List of all static files

## Step 3: Verify Files Are in Git

Make sure static files are committed:

```bash
cd "/Users/dmukunthu/Documents/Cursor AI Camp"
git ls-files static/
```

You should see `static/math_tutor.html` in the list.

If not:
```bash
git add static/
git commit -m "Add static files"
git push
```

## Step 4: Check Docker Build Logs

In Railway:
1. Go to your deployment
2. Check the "Build" logs
3. Look for:
   - `✅ Static files verified`
   - `✅ Math tutor file found`

If you see `⚠️ Math tutor file missing`, the file isn't being copied.

## Step 5: Verify Environment Variables

Make sure these are set in Railway:
- `GROQ_API_KEY` (required)
- `GROQ_MODEL=llama-3.1-8b-instant` (required)

## Step 6: Test Health Endpoint First

Before testing `/math-tutor`, verify the app is running:

```
https://your-app.railway.app/health
```

Should return: `{"status":"healthy","version":"1.0.0"}`

## Step 7: Check Route Registration

Visit:
```
https://your-app.railway.app/docs
```

Look for `/math-tutor` in the list of endpoints. If it's not there, the route isn't being registered.

## Common Issues

### Issue: Static directory not found in logs

**Solution**: The Dockerfile might not be copying files correctly. Check:
1. Is `static/` in your `.gitignore`? (It shouldn't be)
2. Are files committed to git?
3. Check Railway build logs for COPY errors

### Issue: Route returns 500 error

**Solution**: Check the error message - it will tell you:
- What paths were tried
- Current working directory
- Whether static_dir was found

### Issue: Route returns 404 but route exists in /docs

**Solution**: The file exists but path is wrong. Check `/debug/static` to see the actual path.

## Quick Fix Commands

```bash
# 1. Verify files are in git
git ls-files static/math_tutor.html

# 2. If not, add them
git add static/
git commit -m "Ensure static files are committed"
git push

# 3. Railway will auto-redeploy
# Wait 2-3 minutes, then test again
```

## Still Not Working?

1. **Check Railway Logs**: Look for the debug messages I added
2. **Visit `/debug/static`**: This will show exactly what's happening
3. **Check Build Logs**: Verify files are being copied in Docker build
4. **Verify Git**: Make sure `static/` directory is tracked in git

## Expected Log Output

When the app starts correctly, you should see:
```
✅ Found static directory at: /app/static
✅ Mounted static files from: /app/static
```

If you see:
```
⚠️ Static directory not found. Tried paths: [...]
```

Then the static directory isn't being found, and you need to check:
1. Dockerfile is copying `static/` correctly
2. Files are in git
3. Build is completing successfully

---

**After fixing, redeploy and test `/debug/static` first to verify the fix!**

