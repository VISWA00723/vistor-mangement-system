# Visitor Management System

A complete web application for registering company visitors and automatically sending them confirmation emails with QR codes and printable visitor cards.

## Project Structure

```
testemail/
├── backend/                 # FastAPI backend
│   ├── main.py             # Main application
│   ├── requirements.txt     # Python dependencies
│   ├── .env.example         # Environment variables template
│   └── README.md            # Backend documentation
├── frontend/                # React frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── App.js           # Main app component
│   │   └── index.js         # Entry point
│   ├── public/              # Static files
│   ├── package.json         # Node dependencies
│   └── README.md            # Frontend documentation
└── README.md                # This file
```

## Features

### Backend (FastAPI + Python)
- REST API for visitor management
- SMTP email integration for automatic confirmations
- QR code generation for each visitor
- JSON-based data storage
- CORS support for frontend integration

### Frontend (React)
- Modern, responsive UI with Tailwind-inspired styling
- Visitor registration form with validation
- Visitor list with search and filtering
- Printable visitor card layout
- QR code display and scanning preview
- Beautiful gradient design

## Quick Start

### Prerequisites
- Python 3.8+
- Node.js 14+
- npm or yarn

### 1. Backend Setup

```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your SMTP credentials

# Run the server
python main.py
```

The backend will run on `http://localhost:8000`

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

The frontend will open at `http://localhost:3000`

## Configuration

### SMTP Setup (Gmail Example)

1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Update `.env` in the backend:

```
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-16-char-app-password
SENDER_EMAIL=your-email@gmail.com
COMPANY_NAME=Your Company Name
```

### Other Email Providers

- **Outlook**: smtp.office365.com (port 587)
- **SendGrid**: smtp.sendgrid.net (port 587)
- **AWS SES**: email-smtp.[region].amazonaws.com (port 587)

## API Endpoints

### Visitors
- `POST /api/visitors` - Register a new visitor (sends confirmation email)
- `GET /api/visitors` - Get all visitors
- `GET /api/visitors/{visitor_id}` - Get specific visitor
- `DELETE /api/visitors/{visitor_id}` - Delete a visitor

### QR Codes
- `GET /api/qrcode/{visitor_id}` - Get QR code image

## Workflow

1. **Register Visitor**: Fill in the registration form with visitor details
2. **Automatic Email**: System generates QR code and sends confirmation email
3. **View Card**: Display printable visitor card with QR code
4. **Print**: Print the card for the visitor to display
5. **Scan**: QR code can be scanned to verify visitor information

## Data Storage

- **Visitors**: Stored in `backend/visitors.json`
- **QR Codes**: Stored in `backend/qr_codes/` directory

## Troubleshooting

### Email Not Sending
- Check SMTP credentials in `.env`
- Verify firewall allows SMTP port 587
- Check email provider's security settings
- For Gmail, ensure App Password is used (not regular password)

### CORS Errors
- Ensure backend is running on `http://localhost:8000`
- Check frontend is connecting to correct API URL

### QR Code Not Displaying
- Verify `qr_codes/` directory exists in backend folder
- Check file permissions

## Development

### Backend
- Framework: FastAPI
- Email: SMTP with Python email library
- QR Codes: qrcode library
- Database: JSON file storage

### Frontend
- Framework: React 18
- Styling: CSS with responsive design
- QR Display: qrcode.react library
- HTTP Client: axios

## Production Deployment

### Backend
- Use production ASGI server (Gunicorn + Uvicorn)
- Set up proper database (PostgreSQL recommended)
- Use environment variables for secrets
- Enable HTTPS

### Frontend
- Build: `npm run build`
- Deploy to Netlify, Vercel, or similar
- Update API URL to production backend

## License

MIT
