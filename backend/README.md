# Visitor Management System - Backend

FastAPI backend for the visitor management system with SMTP email integration.

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your SMTP credentials:
- `SMTP_SERVER`: Your email provider's SMTP server (e.g., smtp.gmail.com)
- `SMTP_PORT`: SMTP port (usually 587 for TLS)
- `SMTP_USER`: Your email address
- `SMTP_PASSWORD`: Your email password or app-specific password
- `SENDER_EMAIL`: Email to send from
- `COMPANY_NAME`: Your company name

### Gmail Setup (Recommended)
1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Use the generated 16-character password as `SMTP_PASSWORD`

3. Run the server:
```bash
python main.py
```

The API will be available at `http://localhost:8000`

## API Endpoints

- `POST /api/visitors` - Register a new visitor (sends confirmation email)
- `GET /api/visitors` - Get all visitors
- `GET /api/visitors/{visitor_id}` - Get specific visitor
- `GET /api/qrcode/{visitor_id}` - Get QR code image
- `DELETE /api/visitors/{visitor_id}` - Delete a visitor

## Data Storage

Visitor data is stored in `visitors.json` and QR codes in `qr_codes/` directory.
