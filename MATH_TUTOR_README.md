# MathTutor6 - 6th Grade Math Tutor

A patient and encouraging AI math tutor designed specifically for 6th-grade students, built with LangGraph and FastAPI.

## Features

MathTutor6 follows strict teaching rules to ensure students learn effectively:

1. **Never gives answers immediately** - Guides students to discover solutions
2. **Asks guiding questions** - Helps students think through problems
3. **Uses simple language** - Appropriate for 6th-grade level
4. **Step-by-step explanations** - Breaks down problems into manageable steps
5. **Automatic answer checking** - Verifies student answers using math tools
6. **Gentle mistake identification** - Identifies errors without discouraging
7. **Progressive help** - Provides hints first, then worked examples after 2 attempts
8. **Encouraging feedback** - Supports students after every attempt
9. **Grade-appropriate content** - Stays within 6th-grade math concepts
10. **Professional tone** - No emojis or slang, maintains educational focus

## Quick Start

### 1. Start the Server

```bash
# Make sure you have your API keys set up in .env
python run.py
```

Or use the provided scripts:
```bash
./start_server.sh
```

### 2. Access the Math Tutor

Open your browser and navigate to:
```
http://localhost:8000/math-tutor
```

Or use the API directly:
```bash
curl -X POST http://localhost:8000/math-tutor/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What is 15 + 27?"}'
```

## Usage Examples

### Example 1: Simple Addition
**Student:** "What is 15 + 27?"

**MathTutor6:** "Great question! Let's work on 15 + 27 together. Can you tell me what you get when you add 15 and 27? Try working it out step by step."

**Student:** "42"

**MathTutor6:** "Excellent! 42 is correct! Great job working through 15 + 27. Would you like to try another problem?"

### Example 2: Incorrect Answer (First Attempt)
**Student:** "What is 48 - 19?"

**MathTutor6:** "Let's work on 48 - 19. Can you tell me what you get when you subtract these numbers?"

**Student:** "30"

**MathTutor6:** "Not quite. Let me help you think through this. When subtracting 19 from 48, think about what happens when you take away 19. Can you try again? Think about regrouping if needed."

### Example 3: After 2 Incorrect Attempts
**Student:** "What is 6 × 7?"

**MathTutor6:** "Let's work on 6 × 7. Can you tell me what you get when you multiply these numbers?"

**Student:** "40" (incorrect)
**Student:** "41" (incorrect again)

**MathTutor6:** "Let me show you a worked example. For 6 × 7, we can think of it as adding 7 six times: 7 + 7 + 7 + 7 + 7 + 7 = 42. Or we can use the multiplication table: 6 groups of 7 equals 42. The correct answer is 42."

## API Endpoints

### POST `/math-tutor/chat`

Chat with the math tutor.

**Request:**
```json
{
  "message": "What is 15 + 27?",
  "thread_id": "optional_thread_id"
}
```

**Response:**
```json
{
  "response": "Great question! Let's work on 15 + 27 together...",
  "thread_id": "math_tutor_abc123",
  "attempts": 0,
  "help_level": "hint"
}
```

### GET `/math-tutor/health`

Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "service": "math-tutor"
}
```

## Architecture

- **Backend:** FastAPI with LangGraph
- **Agent:** LangGraph state machine with memory
- **LLM:** Configurable (Gemini or OpenAI)
- **Tools:** 
  - `math_check`: Evaluates math expressions and checks answers
  - `generate_practice_problem`: Creates practice problems
- **Frontend:** Beautiful, kid-friendly chat interface

## Configuration

Set up your API keys in `.env`. The math tutor supports multiple providers with the following priority:

1. **Groq** (Recommended - Fast & Free open-source models)
2. **Gemini** (Google)
3. **OpenAI** (Fallback)

### Groq Setup (Recommended)

Groq provides fast inference for open-source models. Get your free API key at [console.groq.com](https://console.groq.com):

```env
# Groq (Priority - open-source models)
GROQ_API_KEY=gsk_your_groq_api_key_here
GROQ_MODEL=gpt-oss-20B
```

**Available Groq Models:**

**GPT OSS Models (Recommended):**
- `gpt-oss-20B` (Fast, excellent capability, supports tool use - **recommended**)
- `gpt-oss-120B` (Most capable, for complex problems)

**Other Open-Source Models:**
- `llama-3.1-8b-instant` (Very fast)
- `llama-3.1-70b-versatile` (More capable)
- `mixtral-8x7b-32768` (Good balance)
- `gemma2-9b-it` (Alternative option)

### Gemini Setup

```env
# For Gemini
GOOGLE_API_KEY=your-google-key-here
GEMINI_MODEL=gemini-1.5-flash
USE_GEMINI=true
```

### OpenAI Setup (Fallback)

```env
# For OpenAI
OPENAI_API_KEY=sk-your-key-here
OPENAI_MODEL=gpt-4o-mini
```

## Teaching Philosophy

MathTutor6 is designed as a **teacher, not a calculator**. It:

- Guides students to discover answers themselves
- Provides hints before full solutions
- Encourages learning through questioning
- Adapts help level based on student attempts
- Maintains a supportive, educational tone

## File Structure

```
src/
├── agent/
│   ├── math_tutor_graph.py      # LangGraph definition
│   ├── math_tutor_nodes.py      # Main tutoring logic
│   ├── math_tutor_state.py      # State schema
│   └── math_tutor_tools.py      # Math evaluation tools
└── api/
    └── math_tutor_api.py        # FastAPI endpoints

static/
└── math_tutor.html              # Frontend UI
```

## Testing

The math tutor automatically:
- Detects when students provide answers
- Checks answers using the `math_check` tool
- Tracks attempt counts
- Adjusts help level (hint → worked example)
- Maintains conversation context via thread IDs

## Troubleshooting

**Issue:** "I need a valid OpenAI API key"
- **Solution:** Set `OPENAI_API_KEY` in your `.env` file

**Issue:** "I've run out of API credits"
- **Solution:** Check your OpenAI billing at https://platform.openai.com/usage

**Issue:** Frontend not loading
- **Solution:** Ensure the `static/` directory exists and contains `math_tutor.html`

## Next Steps

- Add more math topics (fractions, ratios, integers)
- Implement progress tracking
- Add visual problem representations
- Create practice problem sets
- Add parent/teacher dashboard
