# Subscription Service - Intent Research & Email Updates

A service that automatically researches topics/intents from the web and sends email summaries to subscribers on a scheduled basis.

## Features

- **Web Research**: Automatically searches the web for information about any intent/topic
- **Email Summaries**: Sends beautifully formatted HTML email summaries
- **Flexible Scheduling**: Choose from daily, weekly, bi-weekly, or monthly updates
- **Multiple Recipients**: Send updates to multiple email addresses
- **Web UI**: Easy-to-use interface for managing subscriptions
- **REST API**: Full API for programmatic access

## Quick Start

### 1. Set Up Email Configuration

The service requires SMTP credentials to send emails. Add these to your `.env` file:

```env
# SMTP Configuration (required for email sending)
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your_email@gmail.com
SMTP_PASSWORD=your_app_password
FROM_EMAIL=your_email@gmail.com

# Optional: For better web search results
TAVILY_API_KEY=your_tavily_api_key
```

**Note for Gmail users**: You'll need to generate an "App Password" instead of using your regular password:
1. Go to Google Account settings
2. Enable 2-Step Verification
3. Generate an App Password for "Mail"
4. Use that password in `SMTP_PASSWORD`

### 2. Start the Server

```bash
uvicorn src.api.main:app --host 0.0.0.0 --port 8000 --reload
```

### 3. Access the Web UI

Open your browser and navigate to:
- **Subscription Manager UI**: http://localhost:8000/subscriptions-ui
- **API Documentation**: http://localhost:8000/docs

## Using the Service

### Web UI

1. **Create a Subscription**:
   - Enter the intent/topic you want to track (e.g., "Artificial Intelligence", "Climate Change")
   - Add one or more email addresses
   - Select the frequency (daily, weekly, bi-weekly, or monthly)
   - Click "Create Subscription"

2. **Manage Subscriptions**:
   - View all your subscriptions
   - Send an email immediately using "Send Now"
   - Pause or activate subscriptions
   - Delete subscriptions you no longer need

### API Usage

#### Create a Subscription

```bash
curl -X POST "http://localhost:8000/subscriptions" \
  -H "Content-Type: application/json" \
  -d '{
    "intent": "Artificial Intelligence",
    "email_ids": ["user@example.com"],
    "frequency": "weekly"
  }'
```

#### List All Subscriptions

```bash
curl "http://localhost:8000/subscriptions"
```

#### Get a Specific Subscription

```bash
curl "http://localhost:8000/subscriptions/{subscription_id}"
```

#### Update a Subscription

```bash
curl -X PUT "http://localhost:8000/subscriptions/{subscription_id}" \
  -H "Content-Type: application/json" \
  -d '{
    "frequency": "daily",
    "status": "paused"
  }'
```

#### Send Email Now

```bash
curl -X POST "http://localhost:8000/subscriptions/{subscription_id}/send-now"
```

#### Delete a Subscription

```bash
curl -X DELETE "http://localhost:8000/subscriptions/{subscription_id}"
```

## How It Works

1. **Subscription Creation**: When you create a subscription, the system stores it and schedules the first email based on the selected frequency.

2. **Automatic Research**: At the scheduled time, the service:
   - Searches the web for the latest information about the intent
   - Gathers relevant articles and sources
   - Creates a comprehensive summary

3. **Email Delivery**: The summary is formatted as a beautiful HTML email and sent to all subscribed email addresses.

4. **Scheduling**: The scheduler runs in the background, checking every minute for subscriptions that are due to be sent.

## Frequency Options

- **Daily**: Emails sent every day
- **Weekly**: Emails sent once per week
- **Bi-weekly**: Emails sent every 2 weeks
- **Monthly**: Emails sent once per month (30 days)

## Web Search Backends

The service supports two search backends:

1. **Tavily** (recommended): Better quality results, requires API key
   - Set `TAVILY_API_KEY` in your `.env` file
   - Get your API key at https://tavily.com

2. **DuckDuckGo** (fallback): Free, no API key needed
   - Automatically used if Tavily is not configured

## Storage

Subscriptions are stored in a JSON file (`subscriptions.json`) in the project root. This file is automatically created when the first subscription is added.

## Troubleshooting

### Emails Not Sending

1. **Check SMTP Configuration**:
   - Verify `SMTP_USERNAME` and `SMTP_PASSWORD` are set correctly
   - For Gmail, make sure you're using an App Password, not your regular password
   - Check that `SMTP_SERVER` and `SMTP_PORT` are correct for your email provider

2. **Check Scheduler Status**:
   - The scheduler should start automatically when the server starts
   - Look for "✅ Subscription scheduler started" in the server logs

3. **Check Subscription Status**:
   - Make sure subscriptions are set to "active" status
   - Verify the "next_send" time has passed

### Web Search Not Working

1. **Check Internet Connection**: The service needs internet access to search the web

2. **Tavily API Key**: If using Tavily, verify your API key is correct

3. **DuckDuckGo Fallback**: If Tavily fails, DuckDuckGo should automatically be used

### Subscription Not Found

- Verify the subscription ID is correct
- Check that the subscription hasn't been deleted
- List all subscriptions to see available IDs

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/subscriptions` | Create a new subscription |
| GET | `/subscriptions` | List all subscriptions |
| GET | `/subscriptions/{id}` | Get a specific subscription |
| PUT | `/subscriptions/{id}` | Update a subscription |
| DELETE | `/subscriptions/{id}` | Delete a subscription |
| POST | `/subscriptions/{id}/send-now` | Manually trigger email sending |

## Architecture

- **API Layer**: FastAPI endpoints for managing subscriptions
- **Storage Layer**: JSON-based storage for subscriptions
- **Research Service**: Web search integration (Tavily/DuckDuckGo)
- **Email Service**: SMTP-based email sending
- **Scheduler**: Background thread for periodic email sending
- **Web UI**: Modern HTML/JavaScript interface

## Security Notes

- **Email Credentials**: Never commit SMTP credentials to version control
- **API Keys**: Keep API keys secure in `.env` file
- **Production**: In production, consider:
  - Using a proper database instead of JSON files
  - Implementing authentication for the API
  - Using environment-specific SMTP servers
  - Adding rate limiting

## Future Enhancements

Potential improvements:
- Database storage instead of JSON files
- User authentication and multi-user support
- Email templates customization
- Webhook notifications
- Analytics and tracking
- Unsubscribe links in emails
- Email delivery status tracking

