# Intent Research App - Troubleshooting

## "Failed to fetch" Error

If you see a "Failed to fetch" error when using the Intent Research app, follow these steps:

### 1. Restart the Server

The server needs to be restarted to register the new routes. Stop the current server (Ctrl+C) and restart it:

```bash
uvicorn src.api.main:app --host 0.0.0.0 --port 8000 --reload
```

### 2. Verify the Server is Running

Check that the server is accessible:
- Open http://localhost:8000/docs in your browser
- Look for the "Intent Research" section in the API documentation
- You should see:
  - `POST /intent-research/research-and-send`
  - `POST /intent-research/research-only`

### 3. Check Browser Console

1. Open the browser developer tools (F12 or right-click → Inspect)
2. Go to the Console tab
3. Try submitting the form again
4. Look for any error messages that might give more details

### 4. Verify Endpoint is Accessible

Test the endpoint directly using curl:

```bash
curl -X POST http://localhost:8000/intent-research/research-only?intent=test
```

This should return JSON with research data (no email will be sent).

### 5. Check Server Logs

Look at the terminal where the server is running. You should see:
- Server startup messages
- Any error messages when the request is made
- Route registration messages

### 6. Common Issues

**Issue: Server not running**
- Solution: Start the server using the command above

**Issue: Port already in use**
- Solution: Either stop the other process or use a different port:
  ```bash
  uvicorn src.api.main:app --host 0.0.0.0 --port 8001 --reload
  ```
  Then access the UI at: http://localhost:8001/intent-research-ui

**Issue: Import errors**
- Solution: Make sure all dependencies are installed:
  ```bash
  pip install -r requirements.txt
  ```

**Issue: CORS errors**
- Solution: CORS is already configured to allow all origins. If you still see CORS errors, check the server logs.

### 7. Test the API Directly

You can test the API using the Swagger UI:
1. Go to http://localhost:8000/docs
2. Find the "Intent Research" section
3. Click on `POST /intent-research/research-and-send`
4. Click "Try it out"
5. Enter test data:
   ```json
   {
     "intent": "test topic",
     "email_ids": ["your-email@example.com"]
   }
   ```
6. Click "Execute"
7. Check the response

### 8. Verify Email Configuration

If the research works but emails aren't sending:
- Check that SMTP credentials are set in `.env`:
  ```env
  SMTP_SERVER=smtp.gmail.com
  SMTP_PORT=587
  SMTP_USERNAME=your_email@gmail.com
  SMTP_PASSWORD=your_app_password
  FROM_EMAIL=your_email@gmail.com
  ```
- The research will still complete even if email fails - you'll see a warning message

## Still Having Issues?

1. Check the server terminal for detailed error messages
2. Check the browser console (F12) for JavaScript errors
3. Verify all files are saved and the server has been restarted
4. Try accessing the API docs at http://localhost:8000/docs to verify the endpoint exists

