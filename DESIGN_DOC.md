# AI LinkedIn Blog Generator Agent - Design Document

## Overview
An AI agent that automatically identifies trending AI topics, generates engaging LinkedIn blog posts (<1000 words), and creates summary posts (<100 words) with relevant hashtags.

## Architecture

### Agent Framework: LangGraph
- **Orchestration**: LangGraph state machine for multi-step workflow
- **State Management**: LangGraph state with conversation buffer memory
- **Node-based workflow**: Modular nodes for each capability

### Model Layer: OpenAI
- **Primary Model**: GPT-4o for content generation
- **Reasoning Model**: o3-mini for topic analysis (when needed)
- **Fallback**: GPT-4.1 for reliability

### Tooling
- **Memory**: LangGraph state + conversation buffer
- **Web Search**: DuckDuckGo or Tavily API for trending topics
- **Offline Evals**: OpenAI Evals framework
- **Observability**: LangSmith for tracing and monitoring
- **Deployment**: FastAPI + Docker

## Workflow Design

### State Schema
```python
{
    "topic": str,              # Selected trending topic
    "topic_info": dict,        # Web search results about topic
    "blog_content": str,       # Generated blog post
    "summary_post": str,       # Generated summary with hashtags
    "hashtags": list[str],     # Extracted hashtags
    "messages": list,          # Conversation history
    "error": str | None        # Error messages
}
```

### Agent Nodes

1. **Topic Discovery Node**
   - Input: None (or optional topic hint)
   - Action: Search web for trending AI topics
   - Output: List of trending topics with relevance scores
   - Tool: Web search API

2. **Topic Selection Node**
   - Input: List of trending topics
   - Action: LLM selects most interesting/thought-provoking topic
   - Output: Selected topic + reasoning

3. **Research Node**
   - Input: Selected topic
   - Action: Deep web search for topic details, recent news, discussions
   - Output: Comprehensive topic information
   - Tool: Web search API

4. **Blog Generation Node**
   - Input: Topic + research data
   - Action: Generate engaging blog post (<1000 words)
   - Output: Complete blog post
   - Model: GPT-4o with structured prompt

5. **Summary Generation Node**
   - Input: Blog post
   - Action: Generate LinkedIn summary (<100 words) + extract hashtags
   - Output: Summary post with hashtags
   - Model: GPT-4o

6. **Validation Node**
   - Input: Blog + Summary
   - Action: Validate word counts, quality checks
   - Output: Validated content or error

## API Design

### FastAPI Endpoints

#### POST /generate
Generate blog and summary for a topic
```json
{
  "topic": "optional topic hint",
  "auto_discover": true
}
```

Response:
```json
{
  "topic": "selected topic",
  "blog": "full blog content",
  "summary": "summary with hashtags",
  "hashtags": ["#AI", "#MachineLearning"],
  "word_count": {
    "blog": 850,
    "summary": 95
  }
}
```

#### GET /health
Health check endpoint

#### GET /topics
Get list of current trending topics

## Evaluation Strategy

### Offline Evals (OpenAI Evals)
- **Quality Metrics**: 
  - Blog coherence and engagement
  - Summary accuracy
  - Hashtag relevance
- **Length Constraints**: Word count validation
- **Topic Relevance**: Semantic similarity to trending topics

### Online Evals (LangSmith)
- **Tracing**: Full agent execution traces
- **Latency Monitoring**: Per-node execution times
- **Error Tracking**: Failed node executions
- **Cost Tracking**: Token usage per request

## Deployment

### Docker Setup
- Multi-stage build for optimization
- Environment variables for API keys
- Health check endpoint
- Port: 8000

### Environment Variables
- `OPENAI_API_KEY`: Required
- `LANGSMITH_API_KEY`: Optional (for observability)
- `LANGSMITH_PROJECT`: Optional
- `TAVILY_API_KEY`: Optional (for web search)
- `DUCKDUCKGO_SEARCH`: Fallback if Tavily not available

## Project Structure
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
└── README.md
```

## Error Handling
- Graceful degradation if web search fails
- Retry logic for API calls
- Validation at each node
- Clear error messages in state

## Future Enhancements
- Multi-language support
- Custom topic categories
- Scheduled generation
- A/B testing for blog styles
- Integration with LinkedIn API (posting)


