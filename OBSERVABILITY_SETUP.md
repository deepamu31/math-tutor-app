# Observability Setup Guide

This guide explains how to set up and use the observability features for the Reviewer Agent.

## Features

- **Langfuse Integration**: Open-source LLM observability platform
- **Usage Analytics**: Track requests, success rates, latency, and input types
- **Quality Metrics**: Monitor review scores and quality distribution
- **Real-time Dashboard**: Visual analytics dashboard with charts and metrics

## Setup

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

This will install:
- `langfuse` - Open-source LLM observability
- Other required dependencies

### 2. Configure Langfuse (Optional but Recommended)

Langfuse provides detailed tracing and analytics. To enable it:

1. **Sign up for Langfuse Cloud** (free tier available):
   - Go to https://cloud.langfuse.com
   - Create an account
   - Get your API keys from the settings

2. **Or run Langfuse locally**:
   ```bash
   docker run -d -p 3000:3000 langfuse/langfuse
   ```

3. **Add to your `.env` file**:
   ```bash
   # Langfuse Configuration (optional)
   LANGFUSE_PUBLIC_KEY=your-public-key
   LANGFUSE_SECRET_KEY=your-secret-key
   LANGFUSE_HOST=https://cloud.langfuse.com  # or http://localhost:3000 for local
   ```

**Note**: The observability system works without Langfuse! It will use in-memory metrics storage if Langfuse is not configured.

## Usage

### Access the Dashboard

1. **Start the server**:
   ```bash
   python3 run.py
   ```

2. **Open the dashboard**:
   - Navigate to: `http://localhost:8000/reviewer-dashboard`
   - The dashboard auto-refreshes every 30 seconds

### Dashboard Features

The dashboard shows:

1. **Key Metrics Cards**:
   - Total Requests
   - Success Rate
   - Average Latency
   - Total Reviews
   - Average Overall Score

2. **Charts**:
   - Daily Request Trends (line chart)
   - Request Distribution by Type (doughnut chart)
   - Average Quality Scores (bar chart)
   - Score Distribution (pie chart)

3. **Daily Breakdown Table**:
   - Detailed daily statistics
   - Success rates per day
   - Average latency per day

### API Endpoints

#### Get Usage Metrics
```bash
GET /reviewer/metrics/usage?days=7
```

Returns:
- Total requests
- Successful/failed requests
- Success rate
- Average latency
- Requests by input type
- Daily breakdown

#### Get Quality Metrics
```bash
GET /reviewer/metrics/quality?days=7
```

Returns:
- Total reviews with scores
- Average scores by category
- Score distribution (excellent/good/fair/poor)

#### Get Combined Summary
```bash
GET /reviewer/metrics/summary?days=7
```

Returns both usage and quality metrics in one response.

## What Gets Tracked

### Usage Metrics
- Request timestamps
- Input type (text, URL, PDF)
- Content length
- Request latency
- Success/failure status
- Error messages (if any)

### Quality Metrics
- Review scores (clarity, structure, engagement, grammar, overall)
- Score distribution
- Average scores over time

### Langfuse Tracing (if configured)
- Full request/response traces
- LLM generation details
- Token usage
- Latency breakdown
- Error tracking

## Data Storage

Currently, metrics are stored in-memory. This means:
- ✅ Fast and simple
- ✅ No database setup required
- ⚠️ Data is lost on server restart
- ⚠️ Limited to last 1000 requests

For production, consider:
- Using Langfuse (stores data in their database)
- Adding a database (PostgreSQL, MongoDB, etc.)
- Using a time-series database (InfluxDB, TimescaleDB)

## Customization

### Change Metrics Retention

Edit `src/agent/observability.py`:
```python
# Keep only last 1000 requests in memory
if len(metrics_store["requests"]) > 1000:
    metrics_store["requests"] = metrics_store["requests"][-1000:]
```

### Add Custom Metrics

You can add custom tracking in `src/agent/observability.py`:
```python
def track_custom_metric(name: str, value: Any):
    # Your custom tracking logic
    pass
```

## Troubleshooting

### Dashboard shows "No data"
- Make sure you've made some review requests
- Check the time period selector (try "Last 7 Days")
- Verify the server is running

### Langfuse not working
- Check your API keys in `.env`
- Verify Langfuse host URL is correct
- Check server logs for error messages
- The system works without Langfuse - it's optional!

### Metrics not updating
- Refresh the dashboard manually
- Check browser console for errors
- Verify API endpoints are accessible

## Next Steps

1. **Set up Langfuse** for detailed tracing
2. **Add database storage** for persistent metrics
3. **Set up alerts** for error rates or latency spikes
4. **Export metrics** to Prometheus/Grafana for advanced monitoring

## Support

For issues or questions:
- Check server logs: `/tmp/reviewer_server.log`
- Review API responses: `curl http://localhost:8000/reviewer/metrics/summary`
- Check Langfuse dashboard (if configured)


