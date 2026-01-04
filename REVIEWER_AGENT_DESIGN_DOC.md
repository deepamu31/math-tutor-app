# Reviewer Agent - Design Document

## Table of Contents
1. [Overview](#overview)
2. [System Architecture](#system-architecture)
3. [Observability & Telemetry](#observability--telemetry)
4. [Technology Stack](#technology-stack)
5. [Data Flow](#data-flow)
6. [Metrics & Analytics](#metrics--analytics)
7. [Dashboard Design](#dashboard-design)
8. [Implementation Details](#implementation-details)
9. [Future Enhancements](#future-enhancements)
10. [Best Practices](#best-practices)

---

## Overview

### Purpose
The Reviewer Agent is an AI-powered application that provides comprehensive feedback on text articles. This document outlines the system design, with a focus on observability, telemetry, and monitoring capabilities.

### Key Features
- **Article Review**: Analyzes articles from text, URL, or PDF inputs
- **Comprehensive Feedback**: Provides scores, strengths, weaknesses, and improvement suggestions
- **Real-time Observability**: Tracks usage, quality, and performance metrics
- **Analytics Dashboard**: Visual monitoring of agent performance and quality

### Goals
- High availability and reliability
- Comprehensive observability for debugging and optimization
- Quality monitoring to ensure consistent review outputs
- Usage analytics for understanding user patterns

---

## System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Layer                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  Web UI      │  │  Dashboard   │  │  API Clients │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      API Layer (FastAPI)                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Review API   │  │ Metrics API  │  │ Health API   │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    Agent Layer (LangGraph)                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Extract Node │  │ Review Node  │  │ Tools        │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                  LLM Provider (Groq)                        │
│              llama-3.1-8b-instant                            │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              Observability Layer                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  Langfuse    │  │  Metrics     │  │  Tracing     │     │
│  │  (Optional)  │  │  Store       │  │  System      │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

### Component Breakdown

#### 1. **Client Layer**
- **Web UI** (`reviewer_agent.html`): User interface for submitting articles
- **Dashboard** (`reviewer_dashboard.html`): Analytics and monitoring dashboard
- **API Clients**: Direct API access for integrations

#### 2. **API Layer**
- **FastAPI Application**: RESTful API server
- **Review Endpoints**: `/reviewer/review`, `/reviewer/review-pdf`
- **Metrics Endpoints**: `/reviewer/metrics/*`
- **Health Endpoints**: `/reviewer/health`

#### 3. **Agent Layer**
- **LangGraph Workflow**: State machine for review process
- **Extract Content Node**: Handles input extraction (text/URL/PDF)
- **Review Node**: Generates feedback using LLM
- **Tools**: URL extraction, PDF parsing

#### 4. **LLM Provider**
- **Groq API**: High-performance inference
- **Model**: `llama-3.1-8b-instant`
- **Fallback**: None (Groq-only configuration)

#### 5. **Observability Layer**
- **Langfuse**: LLM observability platform (optional)
- **In-Memory Metrics**: Real-time metrics storage
- **Tracing**: Request/response tracing

---

## Observability & Telemetry

### Observability Stack

#### 1. **Langfuse** (Open Source LLM Observability)
- **Purpose**: Detailed LLM tracing and analytics
- **Features**:
  - Request/response tracing
  - Token usage tracking
  - Latency monitoring
  - Error tracking
  - Generation scoring
- **Deployment**: Cloud (cloud.langfuse.com) or self-hosted
- **Status**: Optional but recommended

#### 2. **In-Memory Metrics Store**
- **Purpose**: Fast, lightweight metrics collection
- **Storage**: Python dictionaries (in-memory)
- **Retention**: Last 1000 requests
- **Features**:
  - Request tracking
  - Success/failure rates
  - Latency measurements
  - Quality score aggregation

#### 3. **Custom Metrics System**
- **Purpose**: Application-specific metrics
- **Implementation**: `src/agent/observability.py`
- **Features**:
  - Usage metrics (requests, success rate, latency)
  - Quality metrics (scores, distribution)
  - Daily breakdowns
  - Input type tracking

### Telemetry Data Collection

#### Request-Level Telemetry

**Collected Data:**
```python
{
    "timestamp": "ISO 8601 timestamp",
    "date": "YYYY-MM-DD",
    "input_type": "text|url|pdf",
    "content_length": int,
    "latency_ms": float,
    "success": bool,
    "error": str | None,
    "scores": {
        "clarity": float,
        "structure": float,
        "engagement": float,
        "grammar": float,
        "overall": float
    },
    "trace_id": str | None  # Langfuse trace ID
}
```

#### Agent-Level Telemetry

**Collected Data:**
- Node execution times
- LLM call latencies
- Token usage (if available)
- Error messages and stack traces
- State transitions

#### System-Level Telemetry

**Collected Data:**
- API endpoint response times
- Request rates
- Error rates by endpoint
- Health check status
- Resource utilization (future)

### Telemetry Collection Points

1. **API Entry Point**
   - Request received timestamp
   - Input validation
   - Authentication (if added)

2. **Agent Execution**
   - State transitions
   - Node execution times
   - LLM API calls
   - Tool invocations

3. **Response Generation**
   - Response generation time
   - Output validation
   - Score calculation

4. **Error Handling**
   - Error type and message
   - Stack traces
   - Recovery attempts

---

## Technology Stack

### Core Technologies

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **API Framework** | FastAPI | REST API server |
| **Agent Framework** | LangGraph | Workflow orchestration |
| **LLM Integration** | LangChain | LLM abstraction |
| **LLM Provider** | Groq | Model inference |
| **Observability** | Langfuse | LLM tracing |
| **Frontend** | HTML/CSS/JS | Web UI and Dashboard |
| **Charts** | Chart.js | Data visualization |

### Observability Technologies

#### Langfuse
- **Type**: Open-source LLM observability platform
- **Deployment Options**:
  - Cloud: https://cloud.langfuse.com (free tier available)
  - Self-hosted: Docker container
- **Features**:
  - Trace collection
  - Generation tracking
  - Token usage
  - Cost tracking
  - User feedback collection

#### Custom Metrics System
- **Type**: In-memory Python implementation
- **Storage**: Dictionary-based
- **Retention**: Configurable (default: 1000 requests)
- **Features**:
  - Real-time aggregation
  - Daily statistics
  - Quality metrics
  - Usage analytics

### Future Technology Considerations

1. **Time-Series Database**
   - **Options**: InfluxDB, TimescaleDB, Prometheus
   - **Purpose**: Long-term metrics storage
   - **Benefits**: Historical analysis, retention policies

2. **Distributed Tracing**
   - **Options**: OpenTelemetry, Jaeger
   - **Purpose**: Cross-service tracing
   - **Benefits**: End-to-end request tracking

3. **Log Aggregation**
   - **Options**: ELK Stack, Loki, Splunk
   - **Purpose**: Centralized logging
   - **Benefits**: Searchable logs, alerting

4. **APM (Application Performance Monitoring)**
   - **Options**: Datadog, New Relic, Sentry
   - **Purpose**: Performance monitoring
   - **Benefits**: Real-time alerts, performance insights

---

## Data Flow

### Request Flow with Observability

```
1. Client Request
   │
   ├─► API Endpoint (/reviewer/review)
   │   ├─► Create Langfuse Trace
   │   ├─► Start Timer
   │   └─► Log Request Metadata
   │
   ├─► Agent Execution
   │   ├─► Extract Content Node
   │   │   ├─► Create Span (Langfuse)
   │   │   └─► Track Extraction Time
   │   │
   │   └─► Review Node
   │       ├─► Create Span (Langfuse)
   │       ├─► LLM API Call
   │       │   ├─► Track Token Usage
   │       │   ├─► Track Latency
   │       │   └─► Track Errors
   │       └─► Parse Response
   │
   ├─► Response Generation
   │   ├─► Calculate Metrics
   │   ├─► Store Metrics
   │   ├─► Score Generation (Langfuse)
   │   └─► Return Response
   │
   └─► Post-Request
       ├─► Update Daily Stats
       ├─► Aggregate Quality Metrics
       └─► Update Dashboard Data
```

### Metrics Flow

```
Request → Track Request → Store in Memory → Aggregate Daily Stats
                                              │
                                              ├─► Usage Metrics
                                              ├─► Quality Metrics
                                              └─► Performance Metrics
                                                      │
                                                      └─► Dashboard API
                                                              │
                                                              └─► Dashboard UI
```

---

## Metrics & Analytics

### Usage Metrics

#### Request Metrics
- **Total Requests**: Count of all requests
- **Successful Requests**: Count of successful reviews
- **Failed Requests**: Count of failed reviews
- **Success Rate**: Percentage of successful requests
- **Requests by Type**: Breakdown by input type (text/URL/PDF)

#### Performance Metrics
- **Average Latency**: Mean response time
- **P50/P95/P99 Latency**: Percentile latencies
- **Throughput**: Requests per second
- **Error Rate**: Percentage of failed requests

#### Daily Breakdown
- Requests per day
- Success rate per day
- Average latency per day
- Peak usage times

### Quality Metrics

#### Score Metrics
- **Average Scores**: Mean scores by category
  - Clarity
  - Structure
  - Engagement
  - Grammar
  - Overall
- **Score Distribution**: Count by quality tier
  - Excellent (≥8.5)
  - Good (≥7.0)
  - Fair (≥5.0)
  - Poor (<5.0)

#### Review Quality
- **Completeness**: Percentage of reviews with all fields
- **Score Consistency**: Variance in scores
- **Feedback Quality**: Length and detail of feedback

### System Metrics

#### Health Metrics
- **API Health**: Endpoint availability
- **Agent Health**: Workflow execution status
- **LLM Provider Health**: Groq API status

#### Resource Metrics (Future)
- **CPU Usage**: Server CPU utilization
- **Memory Usage**: Application memory
- **Network I/O**: Request/response sizes

---

## Dashboard Design

### Dashboard Components

#### 1. **Key Metrics Cards**
- Total Requests
- Success Rate
- Average Latency
- Total Reviews
- Average Overall Score

#### 2. **Charts**
- **Daily Request Trends**: Line chart showing requests over time
- **Request Distribution**: Doughnut chart by input type
- **Average Quality Scores**: Bar chart by category
- **Score Distribution**: Pie chart by quality tier

#### 3. **Data Tables**
- **Daily Breakdown**: Detailed daily statistics
- **Recent Requests**: Latest request log (future)

### Dashboard Features

- **Real-time Updates**: Auto-refresh every 30 seconds
- **Time Period Selection**: 1 day, 7 days, 30 days
- **Responsive Design**: Works on desktop and mobile
- **Interactive Charts**: Hover for details, click to drill down

### API Endpoints

#### Metrics Endpoints
```
GET /reviewer/metrics/usage?days=7
GET /reviewer/metrics/quality?days=7
GET /reviewer/metrics/summary?days=7
```

#### Response Format
```json
{
  "usage": {
    "total_requests": 150,
    "successful_requests": 145,
    "failed_requests": 5,
    "success_rate": 96.7,
    "avg_latency_ms": 1250.5,
    "total_by_type": {
      "text": 100,
      "url": 40,
      "pdf": 10
    },
    "daily_breakdown": [...]
  },
  "quality": {
    "total_reviews": 145,
    "avg_scores": {
      "clarity": 8.2,
      "structure": 7.8,
      "engagement": 8.5,
      "grammar": 8.0,
      "overall": 8.1
    },
    "score_distribution": {
      "excellent": 60,
      "good": 70,
      "fair": 15,
      "poor": 0
    }
  },
  "period_days": 7
}
```

---

## Implementation Details

### Observability Module

**Location**: `src/agent/observability.py`

**Key Functions**:
- `track_review_request()`: Track individual requests
- `get_usage_metrics()`: Aggregate usage statistics
- `get_quality_metrics()`: Aggregate quality statistics
- `create_trace()`: Create Langfuse trace
- `create_span()`: Create Langfuse span
- `score_generation()`: Score LLM generation

### Instrumentation Points

#### 1. **API Layer Instrumentation**
```python
# In reviewer_agent_api.py
start_time = time.time()
trace = create_trace("review_article", metadata={...})
# ... agent execution ...
track_review_request(...)
```

#### 2. **Agent Layer Instrumentation**
```python
# In reviewer_agent_nodes.py
# Langfuse callbacks can be added to LLM calls
# Metrics are tracked automatically via API layer
```

### Data Storage

#### Current Implementation
- **Storage**: In-memory Python dictionaries
- **Retention**: Last 1000 requests
- **Persistence**: None (lost on restart)

#### Future Implementation
- **Database**: PostgreSQL or MongoDB
- **Time-Series**: InfluxDB for metrics
- **Retention**: Configurable (e.g., 90 days)

### Configuration

#### Environment Variables
```bash
# Langfuse (Optional)
LANGFUSE_PUBLIC_KEY=your-public-key
LANGFUSE_SECRET_KEY=your-secret-key
LANGFUSE_HOST=https://cloud.langfuse.com

# Metrics (Future)
METRICS_RETENTION_DAYS=90
METRICS_STORAGE_TYPE=memory|database|influxdb
```

---

## Future Enhancements

### Short-Term (1-3 months)

1. **Persistent Storage**
   - Database integration for metrics
   - Historical data retention
   - Backup and recovery

2. **Enhanced Tracing**
   - OpenTelemetry integration
   - Distributed tracing
   - Service map visualization

3. **Alerting**
   - Error rate alerts
   - Latency threshold alerts
   - Quality degradation alerts

### Medium-Term (3-6 months)

1. **Advanced Analytics**
   - User behavior analysis
   - Content type analysis
   - Quality trend analysis

2. **Performance Optimization**
   - Caching layer
   - Request batching
   - Async processing

3. **Multi-Tenant Support**
   - User/organization tracking
   - Usage quotas
   - Custom dashboards

### Long-Term (6-12 months)

1. **ML-Based Quality Assurance**
   - Automated quality scoring
   - Anomaly detection
   - Predictive analytics

2. **A/B Testing Framework**
   - Model comparison
   - Prompt optimization
   - Feature flags

3. **Enterprise Features**
   - SSO integration
   - Audit logs
   - Compliance reporting

---

## Best Practices

### Observability Best Practices

1. **Instrument Early**
   - Add observability from the start
   - Don't add it as an afterthought

2. **Track Key Metrics**
   - Focus on business metrics
   - Track technical metrics
   - Monitor error rates

3. **Use Structured Logging**
   - Consistent log format
   - Include context (trace IDs, user IDs)
   - Appropriate log levels

4. **Set Up Alerts**
   - Error rate thresholds
   - Latency thresholds
   - Quality degradation alerts

5. **Regular Review**
   - Weekly metrics review
   - Monthly dashboard updates
   - Quarterly architecture review

### Telemetry Best Practices

1. **Minimize Overhead**
   - Sample high-volume endpoints
   - Use async logging
   - Batch metrics updates

2. **Protect Privacy**
   - Don't log sensitive data
   - Anonymize user data
   - Comply with regulations (GDPR, etc.)

3. **Data Retention**
   - Define retention policies
   - Archive old data
   - Delete sensitive data

4. **Documentation**
   - Document all metrics
   - Explain calculation methods
   - Provide examples

### Performance Considerations

1. **Metrics Collection**
   - Use in-memory storage for real-time
   - Batch writes to persistent storage
   - Use async operations

2. **Dashboard Performance**
   - Cache aggregated metrics
   - Limit data points in charts
   - Use pagination for tables

3. **API Performance**
   - Add response caching
   - Optimize database queries
   - Use connection pooling

---

## Conclusion

This design document outlines a comprehensive observability and telemetry system for the Reviewer Agent. The system provides:

- **Real-time Monitoring**: Track requests, performance, and quality
- **Historical Analysis**: Understand trends and patterns
- **Debugging Support**: Trace requests end-to-end
- **Quality Assurance**: Monitor review quality and consistency

The architecture is designed to be:
- **Scalable**: Can handle increased load
- **Extensible**: Easy to add new metrics
- **Maintainable**: Clean separation of concerns
- **Cost-Effective**: Uses open-source tools

Future enhancements will focus on:
- Persistent storage
- Advanced analytics
- Alerting and automation
- Enterprise features

---

## Appendix

### A. Glossary

- **Observability**: Ability to understand system behavior from outputs
- **Telemetry**: Automated collection of metrics and logs
- **Tracing**: Following a request through the system
- **Metrics**: Quantitative measurements of system behavior
- **Span**: A single operation within a trace
- **Trace**: A collection of spans representing a request

### B. References

- [Langfuse Documentation](https://langfuse.com/docs)
- [OpenTelemetry Specification](https://opentelemetry.io/docs/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [LangGraph Documentation](https://langchain-ai.github.io/langgraph/)

### C. Related Documents

- `OBSERVABILITY_SETUP.md`: Setup and configuration guide
- `README.md`: General project documentation
- API Documentation: Available at `/docs` endpoint

---

**Document Version**: 1.0  
**Last Updated**: January 2025  
**Author**: Reviewer Agent Development Team

