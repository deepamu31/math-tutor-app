"""Tests for the blog generation agent"""

import pytest
from src.agent.state import AgentState
from src.agent.nodes import (
    topic_discovery_node,
    blog_generation_node,
    summary_generation_node,
    validation_node
)


def test_validation_node():
    """Test validation node with valid content"""
    state: AgentState = {
        "topic": "Test Topic",
        "topic_info": None,
        "trending_topics": None,
        "blog_content": "This is a test blog post with enough words. " * 50,
        "summary_post": "This is a test summary. " * 5 + "#AI #Tech",
        "hashtags": ["#AI", "#Tech"],
        "messages": [],
        "error": None,
        "word_counts": {"blog": 500, "summary": 50}
    }
    
    result = validation_node(state)
    assert result.get("error") is None or len(result.get("error", "")) == 0


def test_validation_node_fails_on_long_blog():
    """Test validation fails when blog exceeds word limit"""
    state: AgentState = {
        "topic": "Test Topic",
        "topic_info": None,
        "trending_topics": None,
        "blog_content": "word " * 2000,  # 2000 words
        "summary_post": "Short summary #AI",
        "hashtags": ["#AI"],
        "messages": [],
        "error": None,
        "word_counts": {"blog": 2000, "summary": 2}
    }
    
    result = validation_node(state)
    assert result.get("error") is not None
    assert "exceeds 1000 words" in result["error"].lower()


def test_validation_node_fails_on_long_summary():
    """Test validation fails when summary exceeds word limit"""
    state: AgentState = {
        "topic": "Test Topic",
        "topic_info": None,
        "trending_topics": None,
        "blog_content": "Valid blog content. " * 50,
        "summary_post": "word " * 150,  # 150 words
        "hashtags": ["#AI"],
        "messages": [],
        "error": None,
        "word_counts": {"blog": 500, "summary": 150}
    }
    
    result = validation_node(state)
    assert result.get("error") is not None
    assert "exceeds 100 words" in result["error"].lower()


@pytest.mark.skip(reason="Requires OpenAI API key and network access")
def test_blog_generation_node():
    """Test blog generation (requires API key)"""
    state: AgentState = {
        "topic": "AI Agents",
        "topic_info": {
            "topic": "AI Agents",
            "summary": "AI agents are autonomous systems...",
            "sources": []
        },
        "trending_topics": None,
        "blog_content": None,
        "summary_post": None,
        "hashtags": None,
        "messages": [],
        "error": None,
        "word_counts": None
    }
    
    result = blog_generation_node(state)
    assert result.get("blog_content") is not None
    assert result.get("word_counts") is not None
    assert result["word_counts"]["blog"] <= 1000


@pytest.mark.skip(reason="Requires OpenAI API key and network access")
def test_summary_generation_node():
    """Test summary generation (requires API key)"""
    state: AgentState = {
        "topic": "AI Agents",
        "topic_info": None,
        "trending_topics": None,
        "blog_content": "This is a comprehensive blog post about AI agents. " * 50,
        "summary_post": None,
        "hashtags": None,
        "messages": [],
        "error": None,
        "word_counts": None
    }
    
    result = summary_generation_node(state)
    assert result.get("summary_post") is not None
    assert result.get("hashtags") is not None
    assert len(result["hashtags"]) > 0
    assert result.get("word_counts") is not None
    assert result["word_counts"]["summary"] <= 100


