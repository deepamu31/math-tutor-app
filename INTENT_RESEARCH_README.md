# Intent Research & Email Sender

A simple app that researches any topic/intent from the web and sends a formatted summary to specified email addresses.

## Features

- 🔍 **Web Research**: Automatically searches the web for information about any intent/topic
- 📧 **Email Summaries**: Sends beautifully formatted HTML email summaries
- 🎯 **Simple Interface**: Easy-to-use web UI for quick research and email sending
- 🔌 **REST API**: Full API for programmatic access

## Quick Start

### 1. Set Up Email Configuration

The app requires SMTP credentials to send emails. Add these to your `.env` file:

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
- **Intent Research UI**: http://localhost:8000/intent-research-ui
- **API Documentation**: http://localhost:8000/docs

## Using the App

### Web UI

1. **Enter Intent/Topic**: Type the topic you want to research (e.g., "Artificial Intelligence", "Climate Change", "Latest Tech News")
2. **Add Email Addresses**: 
   - Enter an email address and click "Add"
   - Add multiple email addresses as needed
   - Remove emails by clicking the × button
3. **Research & Send**: Click "Research & Send Email" to:
   - Search the web for information about your topic
   - Generate a formatted summary
   - Send the summary to all specified email addresses

### API Usage

#### Research and Send Email

```bash
POST /intent-research/research-and-send
Content-Type: application/json

{
  "intent": "Artificial Intelligence",
  "email_ids": ["user1@example.com", "user2@example.com"]
}
```

**Response:**
```json
{
  "success": true,
  "intent": "Artificial Intelligence",
  "message": "Research completed and email sent successfully to 2 recipient(s)",
  "emails_sent": 2,
  "email_recipients": ["user1@example.com", "user2@example.com"],
  "error": null
}
```

#### Research Only (No Email)

```bash
POST /intent-research/research-only?intent=Artificial Intelligence
```

This endpoint allows you to preview research results without sending emails.

## How It Works

1. **Web Research**: The app uses Tavily (if configured) or DuckDuckGo to search the web for information about your intent
2. **Summary Generation**: Research results are compiled into a comprehensive summary with:
   - Main summary text
   - Key points
   - Source links
3. **Email Formatting**: The summary is formatted into a beautiful HTML email
4. **Email Delivery**: The formatted email is sent to all specified recipients via SMTP

## Email Format

The emails include:
- **Header**: Topic/intent name
- **Summary**: Comprehensive summary of the research findings
- **Key Points**: Bulleted list of important points
- **Sources**: Links to original sources with brief descriptions

## Troubleshooting

### Email Not Sending

- Check that SMTP credentials are correctly set in `.env`
- For Gmail, ensure you're using an App Password, not your regular password
- Verify SMTP server and port settings
- Check server logs for detailed error messages

### Research Results Are Limited

- Consider setting up a Tavily API key for better search results
- Without Tavily, the app falls back to DuckDuckGo (which may have rate limits)
- Try being more specific with your intent/topic

### API Errors

- Check that the server is running
- Verify the request format matches the API documentation
- Check server logs for detailed error messages

## Files

- `src/api/intent_research_api.py` - API endpoints
- `src/api/models.py` - Data models (IntentResearchRequest, IntentResearchResponse)
- `static/intent_research.html` - Web UI
- `src/services/web_research.py` - Web research service (reused)
- `src/services/email_service.py` - Email sending service (reused)

## API Endpoints

- `POST /intent-research/research-and-send` - Research intent and send email summary
- `POST /intent-research/research-only` - Research intent without sending email
- `GET /intent-research-ui` - Web UI for the app

Full API documentation available at: http://localhost:8000/docs

