# 🚀 Gradio Quick Start - Deploy in 30 Seconds!

## Step 1: Install Gradio

```bash
pip install gradio
```

## Step 2: Run the App

```bash
python math_tutor_gradio.py
```

You'll see:
```
Running on local URL:  http://127.0.0.1:7860
```

Open that URL in your browser - your math tutor is running!

## Step 3: Share with Friends (Optional)

Edit `math_tutor_gradio.py` and change:
```python
share=False  # Change this to:
share=True   # Get a public URL!
```

Run again:
```bash
python math_tutor_gradio.py
```

You'll get a public URL like:
```
Running on public URL: https://xxxxx.gradio.live
```

**Share this URL with your friends!** 🎉

---

## That's It!

No git, no Docker, no configuration - just run and share!

---

## Environment Variables

Make sure you have `GROQ_API_KEY` set:
- In `.env` file, OR
- As environment variable: `export GROQ_API_KEY=your-key`

---

## Troubleshooting

**App won't start?**
- Check `GROQ_API_KEY` is set
- Make sure all dependencies are installed: `pip install -r requirements.txt`

**Want to stop?**
- Press `Ctrl+C` in the terminal

**Want to change port?**
- Edit `server_port=7860` in `math_tutor_gradio.py`

---

**This is the easiest way to share your app!** 🚀

