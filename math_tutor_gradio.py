"""
Math Tutor - Gradio Version (Easiest Deployment)
Deploy with: gradio deploy
Or share link with: python math_tutor_gradio.py
"""

import os
import gradio as gr
import time
from typing import Optional
from dotenv import load_dotenv

load_dotenv()

# Import the math tutor agent
try:
    from src.agent.math_tutor_graph import math_tutor_agent
    from src.agent.math_tutor_state import MathTutorState
    from langchain_core.messages import HumanMessage
    from src.agent.math_tutor_observability import (
        track_math_tutor_interaction,
        detect_topic
    )
except Exception as e:
    print(f"❌ Error importing math tutor: {e}")
    raise

# Store conversation history per user
conversations = {}

def chat_with_tutor(message: str, history: list, thread_id: Optional[str] = None):
    """Chat function for Gradio interface"""
    
    import uuid
    
    # Get or create thread_id
    if not thread_id:
        thread_id = f"gradio_{uuid.uuid4().hex[:8]}"
    
    start_time = time.time()
    
    try:
        # Get or initialize conversation state
        if thread_id not in conversations:
            conversations[thread_id] = {
                "messages": [],
                "attempts": 0,
                "help_level": "hint"
            }
        
        state_dict = conversations[thread_id]
        
        # Add student message
        student_message = message.strip()
        if not student_message:
            return history, "", thread_id
        
        state_dict["messages"].append(HumanMessage(content=student_message))
        
        # Initialize state
        initial_state: MathTutorState = {
            "topic": None,
            "attempts": state_dict.get("attempts", 0),
            "last_student_answer": state_dict.get("last_student_answer"),
            "mistake_type": state_dict.get("mistake_type"),
            "help_level": state_dict.get("help_level", "hint"),
            "messages": state_dict["messages"],
            "error": None
        }
        
        # Run the agent (use sync invoke for Gradio)
        config = {"configurable": {"thread_id": thread_id}}
        try:
            # Use sync invoke (Gradio doesn't handle async well)
            final_state = math_tutor_agent.invoke(initial_state, config)
        except Exception as agent_error:
            import traceback
            print(f"Agent error: {agent_error}")
            traceback.print_exc()
            # Return a helpful error message
            error_response = f"I encountered an error: {str(agent_error)[:200]}. Please check your GROQ_API_KEY is set correctly."
            history.append([student_message, error_response])
            return history, "", thread_id
        
        # Extract response
        messages = final_state.get("messages", [])
        tutor_response = ""
        
        # Find the last AI message
        for msg in reversed(messages):
            if hasattr(msg, 'content') and msg.__class__.__name__ == 'AIMessage':
                tutor_response = str(msg.content).strip()
                break
        
        if not tutor_response:
            tutor_response = "I'm here to help you with math! What would you like to work on?"
        
        end_time = time.time()
        attempts = final_state.get("attempts", 0)
        help_level = final_state.get("help_level", "hint")
        
        # Update conversation state
        conversations[thread_id]["messages"] = messages
        conversations[thread_id]["attempts"] = attempts
        conversations[thread_id]["help_level"] = help_level
        
        # Detect if answer was correct
        is_correct = None
        response_lower = tutor_response.lower()
        if any(word in response_lower for word in ["correct", "right", "excellent", "great job", "awesome", "perfect"]):
            is_correct = True
        elif any(word in response_lower for word in ["not quite", "incorrect", "wrong", "try again"]):
            is_correct = False
        
        # Track interaction
        try:
            track_math_tutor_interaction(
                thread_id=thread_id,
                student_message=student_message,
                tutor_response=tutor_response,
                start_time=start_time,
                end_time=end_time,
                attempts=attempts,
                help_level=help_level,
                topic=None,
                is_correct=is_correct,
                is_new_session=(len(history) == 0)
            )
        except Exception as track_error:
            print(f"⚠️  Error tracking interaction: {track_error}")
        
        # Update history for Gradio
        history.append([student_message, tutor_response])
        
        return history, "", thread_id
        
    except Exception as e:
        error_msg = f"I encountered an error: {str(e)[:200]}. Please try again."
        history.append([message, error_msg])
        return history, "", thread_id

def clear_conversation(thread_id: str):
    """Clear conversation history"""
    if thread_id in conversations:
        del conversations[thread_id]
    return [], "", ""

# Create Gradio interface
with gr.Blocks(title="MathTutorHS - High School Math Tutor", theme=gr.themes.Soft()) as demo:
    gr.Markdown("""
    # 📚 MathTutorHS - High School Math Tutor
    
    Your friendly math tutor for **Algebra, Geometry, Trigonometry, Pre-Calculus, and Calculus**!
    
    I'll guide you through problems with hints and questions - I won't give away answers easily, but I'll help you learn! 💡
    """)
    
    thread_id_state = gr.State(value="")
    
    chatbot = gr.Chatbot(
        label="Chat with Math Tutor",
        height=500,
        show_copy_button=True
    )
    
    with gr.Row():
        msg = gr.Textbox(
            label="Ask a math question or type your answer",
            placeholder="e.g., 'Help me with derivatives' or 'What is 2x + 5 = 13?'",
            scale=4
        )
        submit_btn = gr.Button("Send", variant="primary", scale=1)
    
    with gr.Row():
        clear_btn = gr.Button("Clear Conversation", variant="secondary")
        thread_display = gr.Textbox(
            label="Session ID",
            interactive=False,
            scale=2
        )
    
    # Stats display
    with gr.Row():
        stats = gr.Markdown("**Problems Solved:** 0 | **Attempts:** 0 | **Help Level:** Hint")
    
    # Example questions
    gr.Markdown("### 💡 Try these examples:")
    examples = gr.Examples(
        examples=[
            ["Help me with derivatives"],
            ["What is the derivative of x²?"],
            ["Solve: 2x + 5 = 13"],
            ["Find the area of a circle with radius 5"],
            ["Explain logarithms"],
            ["Help me with integrals"]
        ],
        inputs=msg
    )
    
    # Event handlers
    msg.submit(chat_with_tutor, [msg, chatbot, thread_id_state], [chatbot, msg, thread_id_state])
    submit_btn.click(chat_with_tutor, [msg, chatbot, thread_id_state], [chatbot, msg, thread_id_state])
    clear_btn.click(clear_conversation, thread_id_state, [chatbot, msg, thread_id_state])
    
    # Update thread display
    thread_id_state.change(
        lambda tid: f"Session: {tid[:16]}..." if tid else "",
        thread_id_state,
        thread_display
    )

if __name__ == "__main__":
    # Check for Groq API key
    groq_key = os.getenv("GROQ_API_KEY")
    if not groq_key or groq_key == "your-groq-api-key-here":
        print("⚠️  WARNING: GROQ_API_KEY not set!")
        print("   Set it in .env file or as environment variable")
        print("   Get your key from: https://console.groq.com/keys")
        print("\n   The app will still run, but math tutor won't work without it.\n")
    
    # Launch Gradio
    demo.launch(
        server_name="0.0.0.0",  # Allow external access
        server_port=7860,
        share=True  # Set to True to get a public share link
    )

