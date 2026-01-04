# 🚀 Groq Setup for Math Tutor

Groq provides **fast, free inference** for open-source models - perfect for the math tutor!

## Why Groq?

- ✅ **Free tier available** - Great for development and testing
- ✅ **Very fast inference** - Low latency responses
- ✅ **Open-source models** - Llama, Mixtral, Gemma
- ✅ **No credit card required** - Get started immediately

## Quick Setup

### 1. Get Your Groq API Key

1. Go to [console.groq.com](https://console.groq.com)
2. Sign up for a free account (no credit card needed)
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key (starts with `gsk_`)

### 2. Update Your .env File

Add these lines:

```env
# Groq Configuration (Priority - open-source models)
GROQ_API_KEY=gsk_your_actual_groq_api_key_here
GROQ_MODEL=llama-3.1-8b-instant
```

### 3. Available Models

Choose the model that fits your needs:

#### GPT OSS Models (OpenAI Open-Source)
| Model | Speed | Capability | Best For |
|-------|-------|------------|----------|
| `gpt-oss-20B` | ⚡⚡ Fast | Excellent | **Recommended - Great balance** |
| `gpt-oss-120B` | ⚡ Fast | Outstanding | Most complex problems |

#### Other Open-Source Models
| Model | Speed | Capability | Best For |
|-------|-------|------------|----------|
| `llama-3.1-8b-instant` | ⚡⚡⚡ Very Fast | Good | Fast responses |
| `llama-3.1-70b-versatile` | ⚡ Fast | Excellent | More complex problems |
| `mixtral-8x7b-32768` | ⚡⚡ Fast | Very Good | Balanced performance |
| `gemma2-9b-it` | ⚡⚡ Fast | Good | Alternative option |

**For 6th-grade math tutoring, `gpt-oss-20B` is recommended** - it's fast, highly capable, and supports tool use!

### 4. Restart the Server

```bash
./stop_server.sh
./start_server.sh
```

You should see:
```
📚 Math Tutor configured with Groq model: llama-3.1-8b-instant
```

## Priority Order

The math tutor checks providers in this order:

1. **Groq** (if `GROQ_API_KEY` is set)
2. **Gemini** (if `GOOGLE_API_KEY` is set and `USE_GEMINI=true`)
3. **OpenAI** (fallback if others not available)

## Testing

Once configured, test it:

```bash
curl -X POST http://localhost:8000/math-tutor/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What is 15 + 27?"}'
```

Or open the UI:
```
http://localhost:8000/math-tutor
```

## Troubleshooting

**Error: "Could not initialize Groq"**
- Check that your API key is correct
- Make sure it starts with `gsk_`
- Verify no extra spaces in `.env` file

**Error: "Model not found"**
- Check the model name spelling
- Use one of the supported models listed above

**Still using OpenAI/Gemini?**
- Make sure `GROQ_API_KEY` is set correctly
- Check server logs to see which provider was selected
- Remove or comment out other API keys if you want to force Groq

## Free Tier Limits

Groq's free tier is generous, but check [console.groq.com](https://console.groq.com) for current limits. For math tutoring, the free tier should be more than sufficient!

## Need Help?

- Groq Docs: https://console.groq.com/docs
- Groq Discord: https://discord.gg/groq
- Check server logs: `tail -f server.log`

