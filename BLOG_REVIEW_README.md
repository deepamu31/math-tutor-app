# 📝 Blog Review App

An AI-powered blog and article reviewer that provides comprehensive feedback on your content. Built with LangGraph and powered by Groq (using GPT OSS models) or OpenAI.

## Features

- **Multiple Input Methods**:
  - Review articles from URLs
  - Upload and review PDF files
  - Paste content directly

- **Comprehensive Analysis**:
  - Overall summary
  - Strengths identification
  - Areas for improvement
  - Actionable recommendations
  - Detailed scores (Clarity, Structure, Engagement, Grammar, Overall)

- **Open Source Models**: Uses GPT OSS models on Groq by default (free tier available)

## Setup

### 1. Install Dependencies

**Important**: Make sure to install all required dependencies before starting the server.

```bash
pip install -r requirements.txt
```

Or install individually:
```bash
pip install pypdf beautifulsoup4 requests
```

The app requires:
- `pypdf` - For PDF extraction
- `beautifulsoup4` - For web scraping (provides `bs4` module)
- `requests` - For HTTP requests

**Troubleshooting**: If you see "ModuleNotFoundError: No module named 'bs4'", run:
```bash
pip install beautifulsoup4
```

### 2. Configure API Keys

Add to your `.env` file:

```env
# Groq Configuration (Recommended - Free tier available)
GROQ_API_KEY=gsk_your_actual_groq_api_key_here
GROQ_MODEL=gpt-oss-20B

# Or use OpenAI (fallback)
OPENAI_API_KEY=sk-your-openai-api-key
OPENAI_MODEL=gpt-4o-mini
```

**Getting a Groq API Key:**
1. Go to [console.groq.com](https://console.groq.com)
2. Sign up for a free account (no credit card needed)
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key (starts with `gsk_`)

### 3. Start the Server

```bash
python run.py
```

Or use the provided scripts:
```bash
./start_server.sh
```

## Usage

### Web UI

Open your browser and navigate to:
```
http://localhost:8000/blog-review-ui
```

### API Endpoints

#### Review from URL
```bash
curl -X POST http://localhost:8000/blog-review/review \
  -H "Content-Type: application/json" \
  -d '{"blog_url": "https://example.com/article"}'
```

#### Review from PDF
```bash
curl -X POST http://localhost:8000/blog-review/review-pdf \
  -F "file=@article.pdf"
```

#### Review Direct Content
```bash
curl -X POST http://localhost:8000/blog-review/review \
  -H "Content-Type: application/json" \
  -d '{"blog_content": "Your blog content here..."}'
```

### Response Format

```json
{
  "review_summary": "Overall summary of the review...",
  "strengths": [
    "Clear writing style",
    "Well-structured arguments",
    "Engaging introduction"
  ],
  "weaknesses": [
    "Could use more examples",
    "Conclusion needs strengthening"
  ],
  "recommendations": [
    "Add more concrete examples",
    "Strengthen the conclusion",
    "Improve transitions between paragraphs"
  ],
  "score": {
    "clarity": 8.5,
    "structure": 7.0,
    "engagement": 9.0,
    "grammar": 8.0,
    "overall": 8.1
  }
}
```

## How It Works

1. **Content Extraction**: 
   - For URLs: Uses BeautifulSoup to extract main content
   - For PDFs: Uses pypdf to extract text
   - For direct content: Uses provided text

2. **AI Review**:
   - Uses LangGraph to orchestrate the review process
   - Analyzes content quality, structure, engagement, and technical aspects
   - Generates comprehensive feedback with scores

3. **Model Priority**:
   - First tries Groq (if `GROQ_API_KEY` is set)
   - Falls back to OpenAI (if `OPENAI_API_KEY` is set)

## Available Models on Groq

- `gpt-oss-20B` - Recommended, great balance of speed and capability
- `gpt-oss-120B` - Most capable, slightly slower
- `llama-3.1-8b-instant` - Very fast
- `llama-3.1-70b-versatile` - Excellent for complex analysis
- `mixtral-8x7b-32768` - Balanced performance

## Troubleshooting

### "Failed to fetch" Error

If you see "Failed to fetch" in the UI:

1. **Check if server is running**:
   ```bash
   # Check if server is running on port 8000
   curl http://localhost:8000/health
   ```

2. **Install missing dependencies**:
   ```bash
   pip install -r requirements.txt
   # Or specifically:
   pip install pypdf beautifulsoup4 requests
   ```

3. **Restart the server** after installing dependencies:
   ```bash
   # Stop the server (Ctrl+C) and restart
   python run.py
   ```

4. **Check server logs** for import errors:
   - Look for "ModuleNotFoundError" or "ImportError"
   - Install any missing modules

5. **Verify the endpoint**:
   - Open http://localhost:8000/docs
   - Look for `/blog-review/review` and `/blog-review/review-pdf` endpoints

### Other Common Errors

**Error: "PDF library not installed"**
- Install: `pip install pypdf`

**Error: "ModuleNotFoundError: No module named 'bs4'"**
- Install: `pip install beautifulsoup4`

**Error: "Failed to extract content from URL"**
- Check if the URL is accessible
- Some websites may block automated access
- Try using the direct text input instead

**Error: "No valid LLM provider configured"**
- Make sure `GROQ_API_KEY` or `OPENAI_API_KEY` is set in your `.env` file
- Restart the server after updating `.env`

**Content extraction issues:**
- Some websites use JavaScript to load content (not supported)
- Try copying the content directly and using the "Direct Text" option

## Architecture

- **State Management**: `BlogReviewState` - Tracks review progress
- **Tools**: 
  - `extract_content_from_url` - Web scraping
  - `extract_content_from_pdf` - PDF text extraction
- **Nodes**:
  - `extract_content_node` - Extracts content from input
  - `review_node` - Generates AI review
- **Graph**: LangGraph workflow orchestrating the review process

## License

Same as the main project.

