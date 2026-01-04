#!/usr/bin/env python3
"""Example script showing how to use the LinkedIn Blog Generator Agent programmatically"""

import asyncio
import os
from dotenv import load_dotenv
from src.agent.graph import agent
from src.agent.state import AgentState

# Load environment variables
load_dotenv()


async def generate_blog_example():
    """Example: Generate a blog with auto-discovered topic"""
    print("🚀 Generating LinkedIn blog with auto-discovered topic...\n")
    
    # Initialize state
    initial_state: AgentState = {
        "topic": None,  # Will auto-discover
        "topic_info": None,
        "trending_topics": None,
        "blog_content": None,
        "summary_post": None,
        "hashtags": None,
        "messages": [],
        "error": None,
        "word_counts": None
    }
    
    # Run the agent
    config = {"configurable": {"thread_id": "example-1"}}
    final_state = await agent.ainvoke(initial_state, config)
    
    # Display results
    if final_state.get("error"):
        print(f"❌ Error: {final_state['error']}")
        return
    
    print(f"✅ Topic: {final_state.get('topic')}\n")
    print(f"📝 Blog ({final_state.get('word_counts', {}).get('blog', 0)} words):")
    print("-" * 80)
    print(final_state.get("blog_content", ""))
    print("-" * 80)
    print(f"\n📱 Summary ({final_state.get('word_counts', {}).get('summary', 0)} words):")
    print(final_state.get("summary_post", ""))
    print(f"\n🏷️  Hashtags: {', '.join(final_state.get('hashtags', []))}")


async def generate_blog_with_topic_example():
    """Example: Generate a blog with a specific topic"""
    print("\n🚀 Generating LinkedIn blog with specific topic...\n")
    
    # Initialize state with a topic
    initial_state: AgentState = {
        "topic": "AI Agents and Autonomous Systems",  # Specific topic
        "topic_info": None,
        "trending_topics": None,
        "blog_content": None,
        "summary_post": None,
        "hashtags": None,
        "messages": [],
        "error": None,
        "word_counts": None
    }
    
    # Run the agent
    config = {"configurable": {"thread_id": "example-2"}}
    final_state = await agent.ainvoke(initial_state, config)
    
    # Display results
    if final_state.get("error"):
        print(f"❌ Error: {final_state['error']}")
        return
    
    print(f"✅ Topic: {final_state.get('topic')}\n")
    print(f"📝 Blog ({final_state.get('word_counts', {}).get('blog', 0)} words):")
    print("-" * 80)
    print(final_state.get("blog_content", "")[:500] + "...")  # First 500 chars
    print("-" * 80)
    print(f"\n📱 Summary ({final_state.get('word_counts', {}).get('summary', 0)} words):")
    print(final_state.get("summary_post", ""))
    print(f"\n🏷️  Hashtags: {', '.join(final_state.get('hashtags', []))}")


async def main():
    """Main function"""
    # Check for API key
    if not os.getenv("OPENAI_API_KEY"):
        print("❌ ERROR: OPENAI_API_KEY not set in environment")
        print("Please set it in .env file or export it:")
        print("  export OPENAI_API_KEY=your_key_here")
        return
    
    # Run examples
    try:
        await generate_blog_example()
        # Uncomment to run second example:
        # await generate_blog_with_topic_example()
    except Exception as e:
        print(f"❌ Error: {str(e)}")
        import traceback
        traceback.print_exc()


if __name__ == "__main__":
    asyncio.run(main())


