# Complete Setup Guide

## System Requirements

- **Python**: 3.8 or higher
- **Node.js**: 14 or higher
- **npm**: 6 or higher
- **Email Account**: Gmail, Outlook, or other SMTP provider

## Installation Steps

### 1. Clone/Extract the Project

```bash
cd testemail
```

### 2. Backend Configuration

#### Step 2a: Set Up Email Credentials

**Gmail Setup (Recommended)**

1. Go to your Google Account: https://myaccount.google.com
2. Click "Security" in the left menu
3. Enable "2-Step Verification" if not already enabled
4. Go to "App passwords" (appears after 2FA is enabled)
5. Select "Mail" and "Windows Computer"
6. Google will generate a 16-character password
7. Copy this password

**Create .env file**

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-16-char-app-password
SENDER_EMAIL=your-email@gmail.com
COMPANY_NAME=Your Company Name
```

#### Step 2b: Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

#### Step 2c: Start Backend Server

```bash
python main.py
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

✅ Backend is running! Keep this terminal open.

### 3. Frontend Setup

In a **new terminal**:

```bash
cd frontend
npm install
npm start
```

The browser will automatically open to `http://localhost:3000`

✅ Frontend is running!

## Using the Application

### Register a Visitor

1. Click the "➕ Register Visitor" tab
2. Fill in the form:
   - **Full Name**: Visitor's name
   - **Email Address**: Where confirmation will be sent
   - **Phone Number**: Contact number
   - **Company**: Visitor's company
   - **Purpose of Visit**: Reason for visit
3. Click "✓ Register Visitor"
4. Check the email inbox for confirmation (with QR code)

### View Visitor Card

1. Click "📋 All Visitors" tab
2. Find the visitor in the list
3. Click "🎫 View Card" button
4. The printable visitor card will display with QR code

### Print Visitor Card

1. On the visitor card page, click "🖨️ Print Card"
2. Select your printer
3. Click "Print"

The card will print in a professional format with:
- Visitor ID
- Name and company
- Visit details
- QR code for scanning
- Contact information

### Delete a Visitor

1. In the "All Visitors" tab
2. Click "🗑️ Delete" button on the visitor card
3. Confirm deletion

## Email Confirmation Details

When a visitor is registered, they receive an email containing:

- Welcome message
- Visitor details summary
- QR code image (embedded)
- Instructions to present at reception

The email is professionally formatted and mobile-friendly.

## QR Code Information

The QR code contains:
- Visitor ID
- Visitor name

When scanned, it can be used to:
- Verify visitor information
- Check-in/check-out
- Access visitor history
- Generate reports

## Data Storage

- **Visitor Data**: `backend/visitors.json`
- **QR Codes**: `backend/qr_codes/` directory

Both are automatically created and managed by the system.

## Troubleshooting

### Email Not Sending

**Problem**: Visitor registered but no email received

**Solutions**:
1. Check `.env` file has correct credentials
2. For Gmail, verify you're using App Password (not regular password)
3. Check spam/junk folder
4. Verify SMTP port 587 is not blocked by firewall
5. Check backend console for error messages

### Frontend Won't Load

**Problem**: Page shows "Cannot GET /"

**Solutions**:
1. Verify backend is running on port 8000
2. Check frontend is running on port 3000
3. Clear browser cache (Ctrl+Shift+Delete)
4. Check browser console for errors (F12)

### QR Code Not Displaying

**Problem**: QR code image shows as broken

**Solutions**:
1. Refresh the page
2. Check `backend/qr_codes/` directory exists
3. Check file permissions on the directory
4. Restart backend server

### Port Already in Use

**Problem**: "Address already in use" error

**Solutions**:
1. Find process using the port:
   - Windows: `netstat -ano | findstr :8000`
   - Mac/Linux: `lsof -i :8000`
2. Kill the process:
   - Windows: `taskkill /PID <PID> /F`
   - Mac/Linux: `kill -9 <PID>`
3. Restart the server

## Advanced Configuration

### Change Company Name

Edit `backend/.env`:
```
COMPANY_NAME=Your New Company Name
```

Restart backend server.

### Use Different Email Provider

**Outlook**:
```
SMTP_SERVER=smtp.office365.com
SMTP_PORT=587
SMTP_USER=your-email@outlook.com
SMTP_PASSWORD=your-password
```

**SendGrid**:
```
SMTP_SERVER=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=your-sendgrid-api-key
```

### Production Deployment

For production use:

1. **Backend**:
   - Use production ASGI server (Gunicorn)
   - Set up PostgreSQL database
   - Use environment variables for secrets
   - Enable HTTPS

2. **Frontend**:
   - Run `npm run build`
   - Deploy to Netlify, Vercel, or similar
   - Update API URL to production backend

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review backend console logs
3. Check browser console (F12)
4. Verify all credentials in `.env`

## Next Steps

1. Customize the company branding
2. Add user authentication
3. Implement visitor check-in/check-out
4. Add database for persistent storage
5. Deploy to production
