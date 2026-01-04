# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Set Up Environment

```bash
# Copy environment template
cp .env.example .env

# Edit .env and add your OpenAI API key (required)
# OPENAI_API_KEY=sk-your-key-here
```

### Step 2: Install Dependencies

```bash
# Using pip
pip install -r requirements.txt

# OR using make
make install
```

### Step 3: Run the Agent

**Option A: Direct Python**
```bash
python run.py
```

**Option B: Using Make**
```bash
make run
```

**Option C: Docker (Recommended)**
```bash
# Build and run
docker-compose up --build

# Or using make
make docker-build
make docker-up
```

### Step 4: Test the API

Once running, visit:
- **API Docs**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/health

### Step 5: Generate Your First Blog

```bash
# Using curl
curl -X POST "http://localhost:8000/generate" \
  -H "Content-Type: application/json" \
  -d '{"auto_discover": true}'

# Or with a specific topic
curl -X POST "http://localhost:8000/generate" \
  -H "Content-Type: application/json" \
  -d '{"topic": "AI Agents", "auto_discover": false}'
```

## 📋 Optional Setup

### LangSmith Observability

1. Get API key from https://smith.langchain.com
2. Add to `.env`:
   ```env
   LANGSMITH_API_KEY=your_key
   LANGSMITH_PROJECT=linkedin-blog-agent
   LANGCHAIN_TRACING_V2=true
   ```

### Enhanced Web Search (Tavily)

1. Get API key from https://tavily.com
2. Add to `.env`:
   ```env
   TAVILY_API_KEY=your_key
   ```

## 🧪 Run Tests

```bash
pytest tests/ -v
```

## 🐛 Troubleshooting

**Issue**: `OPENAI_API_KEY not set`
- Solution: Make sure `.env` file exists and contains your OpenAI API key

**Issue**: Web search fails
- Solution: Check internet connection. DuckDuckGo will work as fallback even without Tavily

**Issue**: Docker build fails
- Solution: Ensure Docker is running and you have sufficient disk space

## 📚 Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Check [DESIGN_DOC.md](DESIGN_DOC.md) for architecture details
- Explore the API at http://localhost:8000/docs


