# LinkedIn Blog Generator Agent

An AI agent that automatically identifies trending AI topics, generates engaging LinkedIn blog posts (<1000 words), and creates summary posts (<100 words) with relevant hashtags.

## 🏗️ Architecture

- **Agent Framework**: LangGraph (LangChain ecosystem)
- **Model Layer**: OpenAI (GPT-4o / GPT-4o-mini)
- **Memory & Knowledge**: LangGraph state, conversation buffer
- **Offline Evals**: OpenAI Evals framework
- **Online Evals & Observability**: LangSmith
- **Deployment**: FastAPI + Docker

## 🚀 Quick Start

### Prerequisites

- Python 3.11+
- Docker and Docker Compose (for containerized deployment)
- OpenAI API key
- (Optional) Tavily API key for enhanced web search
- (Optional) LangSmith API key for observability

### 🛍️ Online Shopping Site

The platform now includes a complete online shopping site with AI customer service!

**Access the shopping site**: http://localhost:8000/shop

Features:
- Product catalog with search and filtering
- Shopping cart functionality
- Checkout process
- AI-powered customer service chat widget

See [SHOPPING_SITE_README.md](SHOPPING_SITE_README.md) for detailed documentation.

### Installation

1. **Clone and navigate to the project directory**

2. **Set up environment variables**

   Copy `.env.example` to `.env` and fill in your API keys:
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   TAVILY_API_KEY=your_tavily_api_key_here  # Optional
   LANGSMITH_API_KEY=your_langsmith_api_key_here  # Optional
   ```

3. **Install dependencies**

   ```bash
   pip install -r requirements.txt
   ```

### Running Locally

**Option 1: Direct Python execution**

```bash
uvicorn src.api.main:app --host 0.0.0.0 --port 8000 --reload
```

**Option 2: Docker Compose (Recommended)**

```bash
docker-compose up --build
```

The API will be available at `http://localhost:8000`

### API Documentation

Once running, visit:
- **Web UI**: http://localhost:8000/ (Interactive interface)
- **Swagger UI**: http://localhost:8000/docs (API documentation)
- **ReDoc**: http://localhost:8000/redoc (Alternative API docs)

## 🖥️ Web Interface

A modern web UI is included for easy blog generation!

**Access the UI**: http://localhost:8000/

Features:
- Optional topic input or auto-discovery
- Real-time generation progress
- Beautiful results display
- Copy to clipboard functionality
- Download as text file

See [UI_README.md](UI_README.md) for detailed UI documentation.

## 📡 API Endpoints

### `POST /generate`

Generate a LinkedIn blog post and summary on a trending AI topic.

**Request:**
```json
{
  "topic": "optional topic hint",
  "auto_discover": true
}
```

**Response:**
```json
{
  "topic": "Selected AI topic",
  "blog": "Full blog content...",
  "summary": "Summary with hashtags...",
  "hashtags": ["#AI", "#MachineLearning"],
  "word_counts": {
    "blog": 850,
    "summary": 95
  },
  "error": null
}
```

### `GET /topics`

Get list of currently trending AI topics.

**Response:**
```json
{
  "topics": [
    {
      "title": "Topic title",
      "content": "Topic description",
      "url": "source URL",
      "score": 0.95
    }
  ]
}
```

### `GET /health`

Health check endpoint.

## 🔄 Agent Workflow

The agent follows this workflow:

1. **Topic Discovery**: Searches web for trending AI topics
2. **Topic Selection**: LLM selects most interesting topic
3. **Research**: Deep research on selected topic
4. **Blog Generation**: Creates engaging blog post (<1000 words)
5. **Summary Generation**: Creates LinkedIn summary (<100 words) with hashtags
6. **Validation**: Validates word counts and content quality

## 🧪 Testing

Run tests:
```bash
pytest tests/
```

## 📊 Observability

### LangSmith Integration

If `LANGSMITH_API_KEY` is set, all agent executions will be traced in LangSmith:

1. Go to https://smith.langchain.com
2. Create a project (or use default)
3. Set `LANGSMITH_PROJECT` in `.env`
4. All traces will appear in your LangSmith dashboard

### Evaluation

Offline evaluations can be set up using the OpenAI Evals framework. See `src/evals/offline_evals.py` for examples.

## 🐳 Docker Deployment

### Build and Run

```bash
docker-compose up --build
```

### Environment Variables

Set environment variables in `.env` file or pass them directly:

```bash
docker-compose up -e OPENAI_API_KEY=your_key
```

## 📁 Project Structure

```
linkedin-blog-agent/
├── src/
│   ├── agent/
│   │   ├── __init__.py
│   │   ├── graph.py          # LangGraph definition
│   │   ├── nodes.py          # Node implementations
│   │   ├── state.py          # State schema
│   │   └── tools.py          # Web search tools
│   ├── api/
│   │   ├── __init__.py
│   │   ├── main.py           # FastAPI app
│   │   └── models.py         # Pydantic models
│   └── evals/
│       ├── __init__.py
│       └── offline_evals.py  # OpenAI Evals setup
├── tests/
│   └── test_agent.py
├── Dockerfile
├── docker-compose.yml
├── requirements.txt
├── .env.example
├── DESIGN_DOC.md
└── README.md
```

## 🔧 Configuration

### Web Search

The agent supports two search backends:
1. **Tavily** (recommended): Better quality results, requires API key
2. **DuckDuckGo** (fallback): Free, no API key needed

Set `TAVILY_API_KEY` to use Tavily, otherwise DuckDuckGo will be used.

### Models

Default models can be changed in `src/agent/nodes.py`:
- Blog generation: `gpt-4o`
- Topic selection: `gpt-4o-mini`

## 🐛 Troubleshooting

### Common Issues

1. **"OPENAI_API_KEY not set"**
   - Ensure `.env` file exists and contains `OPENAI_API_KEY`

2. **Web search fails**
   - Check internet connection
   - If using Tavily, verify API key is correct
   - DuckDuckGo should work as fallback

3. **Docker build fails**
   - Ensure Docker is running
   - Check Python version compatibility (3.11+)

## 📝 License

MIT License

## 🤝 Contributing

Contributions welcome! Please open an issue or submit a PR.

## 📧 Support

For issues or questions, please open an issue on the repository.

