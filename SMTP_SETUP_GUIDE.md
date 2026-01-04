# SMTP Email Setup Guide

## Quick Setup for Gmail

### Step 1: Generate Gmail App Password

1. Go to your Google Account: https://myaccount.google.com/
2. Navigate to **Security** → **2-Step Verification** (enable it if not already enabled)
3. Scroll down to **App passwords**
4. Click **App passwords**
5. Select **Mail** as the app and **Other (Custom name)** as the device
6. Enter a name like "Intent Research App"
7. Click **Generate**
8. **Copy the 16-character password** (you'll need this in Step 2)

### Step 2: Configure .env File

Open your `.env` file and update the SMTP settings:

```env
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your_email@gmail.com
SMTP_PASSWORD=xxxx xxxx xxxx xxxx  # The 16-character app password from Step 1
FROM_EMAIL=your_email@gmail.com
```

**Important:**
- Use your **full Gmail address** for `SMTP_USERNAME` and `FROM_EMAIL`
- Use the **16-character App Password** (not your regular Gmail password)
- Remove spaces from the app password if it has any

### Step 3: Restart the Server

After updating `.env`, restart the server:

```bash
# Stop the server (Ctrl+C)
# Then restart:
python3 run.py
```

### Step 4: Test

Try using the Intent Research app again. The email should now send successfully!

## Other Email Providers

### Outlook/Hotmail

```env
SMTP_SERVER=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USERNAME=your_email@outlook.com
SMTP_PASSWORD=your_password
FROM_EMAIL=your_email@outlook.com
```

### Yahoo Mail

```env
SMTP_SERVER=smtp.mail.yahoo.com
SMTP_PORT=587
SMTP_USERNAME=your_email@yahoo.com
SMTP_PASSWORD=your_app_password  # Generate at https://login.yahoo.com/account/security
FROM_EMAIL=your_email@yahoo.com
```

### Custom SMTP Server

```env
SMTP_SERVER=your_smtp_server.com
SMTP_PORT=587  # or 465 for SSL
SMTP_USERNAME=your_username
SMTP_PASSWORD=your_password
FROM_EMAIL=your_email@domain.com
```

## Troubleshooting

### "SMTP credentials not configured"
- Make sure `.env` file has `SMTP_USERNAME` and `SMTP_PASSWORD` set
- Restart the server after updating `.env`

### "SMTP authentication failed"
- **For Gmail**: Make sure you're using an App Password, not your regular password
- Check that 2-Step Verification is enabled
- Verify the app password is correct (no extra spaces)

### "Connection refused" or "Timeout"
- Check your firewall settings
- Verify SMTP server and port are correct
- Some networks block SMTP ports - try a different network

### Still having issues?
- Check server logs for detailed error messages
- Verify your email provider allows SMTP access
- Some providers require enabling "Less secure app access" (Gmail uses App Passwords instead)

