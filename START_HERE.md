# 🏢 Visitor Management System - START HERE

Welcome! This is your complete visitor management web application. Follow this guide to get started.

## 📋 What You Have

A production-ready web application with:
- ✅ React frontend with beautiful UI
- ✅ FastAPI backend with REST API
- ✅ Automatic email confirmations
- ✅ QR code generation
- ✅ Printable visitor cards
- ✅ Complete documentation

## 🚀 Quick Start (5 Minutes)

### Step 1: Configure Email
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` and add your Gmail credentials:
```
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-16-char-app-password
SENDER_EMAIL=your-email@gmail.com
COMPANY_NAME=Your Company Name
```

**Need Gmail App Password?**
1. Go to https://myaccount.google.com/apppasswords
2. Select Mail and Windows Computer
3. Copy the 16-character password
4. Paste into `.env`

### Step 2: Start Backend
```bash
cd backend
pip install -r requirements.txt
python main.py
```

✅ Backend running at http://localhost:8000

### Step 3: Start Frontend (New Terminal)
```bash
cd frontend
npm install
npm start
```

✅ Frontend opens at http://localhost:3000

### Step 4: Test It!
1. Fill in the registration form
2. Click "Register Visitor"
3. Check your email for confirmation
4. View and print the visitor card

**Done!** 🎉

---

## 📚 Documentation Guide

### For Quick Setup
👉 **[QUICKSTART.md](QUICKSTART.md)** - 5-minute setup guide

### For Detailed Setup
👉 **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Complete installation with troubleshooting

### For Feature Overview
👉 **[FEATURES_GUIDE.md](FEATURES_GUIDE.md)** - All features explained with examples

### For Project Overview
👉 **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Complete project details

### For File Details
👉 **[FILE_MANIFEST.md](FILE_MANIFEST.md)** - All files and their purposes

### For Deployment
👉 **[DEPLOYMENT.md](DEPLOYMENT.md)** - Production deployment options

### For Main Docs
👉 **[README.md](README.md)** - Main project documentation

---

## 🎯 What Each Component Does

### Frontend (React)
- Beautiful visitor registration form
- List of all registered visitors
- Printable visitor cards with QR codes
- Responsive design (desktop, tablet, mobile)

### Backend (FastAPI)
- REST API for visitor management
- Automatic email sending via SMTP
- QR code generation
- JSON data storage

### Email System
- Sends confirmation email automatically
- Includes embedded QR code
- Professional HTML template
- Mobile-friendly design

### QR Codes
- Generated automatically per visitor
- Embedded in email
- Displayed on visitor card
- Scannable for verification

---

## 🔧 Configuration

### Email Providers

**Gmail (Recommended)**
```
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
```

**Outlook**
```
SMTP_SERVER=smtp.office365.com
SMTP_PORT=587
```

**SendGrid**
```
SMTP_SERVER=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
```

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for more providers.

### Customize Company Name
Edit `backend/.env`:
```
COMPANY_NAME=Your Company Name
```

Restart backend to apply changes.

---

## 📁 Project Structure

```
testemail/
├── backend/              # FastAPI application
│   ├── main.py          # Main app
│   ├── requirements.txt  # Dependencies
│   └── .env.example      # Config template
├── frontend/             # React application
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── App.js        # Main app
│   │   └── index.js      # Entry point
│   └── package.json      # Dependencies
├── README.md             # Main docs
├── QUICKSTART.md         # 5-min setup
├── SETUP_GUIDE.md        # Detailed setup
├── FEATURES_GUIDE.md     # Feature details
├── DEPLOYMENT.md         # Production guide
└── START_HERE.md         # This file
```

---

## ✨ Key Features

### 1. Visitor Registration
- Simple form with validation
- Automatic ID generation
- Instant confirmation email

### 2. Email Confirmation
- Sent automatically
- Includes QR code
- Professional template
- Mobile-friendly

### 3. QR Codes
- Generated per visitor
- Embedded in email
- Displayed on card
- Scannable

### 4. Visitor Cards
- Professional layout
- Printable format
- Company branding
- All visitor details

### 5. Visitor Management
- View all visitors
- Delete records
- Search functionality
- Responsive design

---

## 🐛 Troubleshooting

### Email Not Sending?
1. Check `.env` has correct credentials
2. For Gmail, verify you're using App Password (not regular password)
3. Check spam folder
4. See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed help

### Frontend Won't Load?
1. Make sure backend is running on port 8000
2. Make sure frontend is running on port 3000
3. Clear browser cache
4. Check browser console (F12)

### QR Code Not Showing?
1. Refresh the page
2. Check `backend/qr_codes/` directory exists
3. Restart backend server

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for more troubleshooting.

---

## 📊 API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/visitors` | Register visitor (sends email) |
| GET | `/api/visitors` | Get all visitors |
| GET | `/api/visitors/{id}` | Get specific visitor |
| GET | `/api/qrcode/{id}` | Get QR code image |
| DELETE | `/api/visitors/{id}` | Delete visitor |

---

## 🌐 URLs

**Development:**
- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs

**Production:**
- Update URLs in `.env` and frontend configuration

---

## 📦 What's Included

### Backend
- FastAPI application
- SMTP email integration
- QR code generation
- REST API
- JSON data storage

### Frontend
- React 18 application
- Responsive UI
- Form validation
- QR code display
- Print support

### Documentation
- Setup guides
- Feature guides
- Deployment guide
- Troubleshooting
- File manifest

### Scripts
- Windows startup script (start.bat)
- Unix startup script (start.sh)
- Git ignore rules

---

## 🚀 Next Steps

1. **Get it running**: Follow [QUICKSTART.md](QUICKSTART.md)
2. **Learn features**: Read [FEATURES_GUIDE.md](FEATURES_GUIDE.md)
3. **Customize**: Edit company name and branding
4. **Deploy**: See [DEPLOYMENT.md](DEPLOYMENT.md)
5. **Enhance**: Add more features as needed

---

## 💡 Tips

- **Backup Data**: Regularly backup `backend/visitors.json`
- **Monitor Emails**: Check spam folder for test emails
- **Test Print**: Print a test card before using with real visitors
- **Customize**: Update company name in `.env`
- **Secure**: Keep `.env` file secure with credentials

---

## 📞 Support

### Common Issues
See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed troubleshooting

### Documentation
- [README.md](README.md) - Main documentation
- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Installation help
- [FEATURES_GUIDE.md](FEATURES_GUIDE.md) - Feature details
- [DEPLOYMENT.md](DEPLOYMENT.md) - Production deployment

### Backend Docs
- [backend/README.md](backend/README.md) - Backend documentation
- FastAPI Docs: http://localhost:8000/docs (when running)

### Frontend Docs
- [frontend/README.md](frontend/README.md) - Frontend documentation

---

## 🎓 Learning Resources

- **FastAPI**: https://fastapi.tiangolo.com/
- **React**: https://react.dev/
- **Python**: https://python.org/
- **JavaScript**: https://developer.mozilla.org/en-US/docs/Web/JavaScript/

---

## 📝 Quick Reference

### Start Backend
```bash
cd backend
python main.py
```

### Start Frontend
```bash
cd frontend
npm start
```

### Install Dependencies
```bash
# Backend
cd backend
pip install -r requirements.txt

# Frontend
cd frontend
npm install
```

### Configure Email
```bash
cd backend
cp .env.example .env
# Edit .env with your credentials
```

### View API Documentation
http://localhost:8000/docs (when backend is running)

---

## ✅ Checklist

Before going live:
- [ ] Email configured and tested
- [ ] Backend running without errors
- [ ] Frontend loading correctly
- [ ] Test visitor registration
- [ ] Test email delivery
- [ ] Test QR code display
- [ ] Test card printing
- [ ] Backup system in place
- [ ] Company name customized
- [ ] Ready to deploy

---

## 🎉 You're All Set!

Your visitor management system is ready to use. Start with [QUICKSTART.md](QUICKSTART.md) to get up and running in 5 minutes.

**Questions?** Check the relevant documentation file or see [SETUP_GUIDE.md](SETUP_GUIDE.md) for troubleshooting.

**Ready to deploy?** See [DEPLOYMENT.md](DEPLOYMENT.md) for production options.

---

**Happy managing! 🚀**
