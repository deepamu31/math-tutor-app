# ☁️ Cloudflare Tunnel - Alternative to ngrok (No Signup!)

If you don't want to sign up for ngrok, Cloudflare Tunnel is a great alternative!

## Install Cloudflare Tunnel

```bash
brew install cloudflare/cloudflare/cloudflared
```

## Create Tunnel (One Command!)

```bash
cloudflared tunnel --url http://localhost:8000
```

You'll get a URL like:
```
https://xxxxx.trycloudflare.com
```

**That's it!** No signup, no authentication needed for basic use!

---

## Comparison:

| Feature | ngrok | Cloudflare Tunnel |
|---------|-------|-------------------|
| Signup Required | ✅ Yes (free) | ❌ No (for basic) |
| Setup Time | 2 min | 1 min |
| Free Tier | ✅ Yes | ✅ Yes |
| URL Format | `xxxxx.ngrok-free.app` | `xxxxx.trycloudflare.com` |

---

## Quick Start with Cloudflare:

```bash
# Install
brew install cloudflare/cloudflare/cloudflared

# Run (while your server is running on port 8000)
cloudflared tunnel --url http://localhost:8000
```

**Share the URL it gives you!** 🎉

