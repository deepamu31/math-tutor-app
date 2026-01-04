# Subscription Service - Quick Start Guide

## What Was Built

A complete subscription service that:
1. Takes an **Intent** (topic to research)
2. Takes **Email IDs** (recipients)
3. Takes a **Frequency** (daily, weekly, bi-weekly, monthly)
4. Automatically researches the intent from the web
5. Sends email summaries to recipients on the requested schedule

## Quick Setup

### 1. Configure Email (Required)

Add to your `.env` file:

```env
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your_email@gmail.com
SMTP_PASSWORD=your_app_password
FROM_EMAIL=your_email@gmail.com
```

**For Gmail**: You need an "App Password" (not your regular password):
- Go to Google Account → Security → 2-Step Verification → App Passwords
- Generate password for "Mail" and use it in `SMTP_PASSWORD`

### 2. Start the Server

```bash
uvicorn src.api.main:app --host 0.0.0.0 --port 8000 --reload
```

### 3. Access the UI

Open: **http://localhost:8000/subscriptions-ui**

## Usage

### Create a Subscription

1. Enter a topic (e.g., "Artificial Intelligence", "Climate Change")
2. Add email addresses (click "Add" after each)
3. Select frequency
4. Click "Create Subscription"

The system will:
- Research the topic from the web
- Send the first email immediately (if you click "Send Now")
- Schedule future emails based on your frequency

### Manage Subscriptions

- **Send Now**: Manually trigger an email
- **Pause/Activate**: Temporarily stop/start emails
- **Delete**: Remove subscription

## API Endpoints

- `POST /subscriptions` - Create subscription
- `GET /subscriptions` - List all
- `GET /subscriptions/{id}` - Get one
- `PUT /subscriptions/{id}` - Update
- `DELETE /subscriptions/{id}` - Delete
- `POST /subscriptions/{id}/send-now` - Send email now

Full API docs: http://localhost:8000/docs

## Files Created

- `src/api/subscription_models.py` - Data models
- `src/api/subscription_api.py` - API endpoints
- `src/services/web_research.py` - Web search service
- `src/services/email_service.py` - Email sending
- `src/services/subscription_storage.py` - Storage (JSON)
- `src/services/scheduler.py` - Background scheduler
- `static/subscriptions.html` - Web UI

## How It Works

1. **Scheduler** runs in background, checking every minute
2. When a subscription is due, it:
   - Searches web for the intent (using Tavily or DuckDuckGo)
   - Formats results into HTML email
   - Sends to all subscribed emails
   - Updates next send time

## Troubleshooting

**Emails not sending?**
- Check SMTP credentials in `.env`
- For Gmail, use App Password (not regular password)
- Check server logs for errors

**Web search not working?**
- Check internet connection
- Optional: Add `TAVILY_API_KEY` for better results

See `SUBSCRIPTION_SERVICE_README.md` for detailed documentation.

