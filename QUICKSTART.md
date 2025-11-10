# Quick Start Guide

Get the Visitor Management System up and running in 5 minutes!

## Step 1: Configure Email (2 minutes)

### For Gmail Users (Recommended)
1. Go to https://myaccount.google.com/apppasswords
2. Select "Mail" and "Windows Computer"
3. Copy the 16-character password
4. Edit `backend/.env`:
```
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=paste-16-char-password-here
SENDER_EMAIL=your-email@gmail.com
COMPANY_NAME=Your Company Name
```

### For Other Providers
See the main README.md for configuration details.

## Step 2: Start Backend (1 minute)

```bash
cd backend
pip install -r requirements.txt
python main.py
```

✅ Backend running at http://localhost:8000

## Step 3: Start Frontend (1 minute)

In a new terminal:
```bash
cd frontend
npm install
npm start
```

✅ Frontend opens at http://localhost:3000

## Step 4: Test the System (1 minute)

1. Fill in the visitor registration form
2. Click "Register Visitor"
3. Check your email for the confirmation with QR code
4. Click "View Card" to see the printable visitor card
5. Click "Print Card" to print it

## That's It! 🎉

Your visitor management system is ready to use!

## Troubleshooting

**Email not sending?**
- Check `.env` credentials are correct
- Verify SMTP port 587 is not blocked by firewall
- For Gmail, ensure you're using App Password, not regular password

**Frontend won't connect?**
- Make sure backend is running on port 8000
- Check browser console for errors

**QR code not showing?**
- Refresh the page
- Check backend console for errors

## Next Steps

- Customize company name and branding
- Set up database for production use
- Deploy to cloud (Heroku, AWS, etc.)
- Add user authentication
- Implement visitor check-in/check-out
