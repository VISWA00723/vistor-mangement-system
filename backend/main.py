from fastapi import FastAPI, HTTPException, UploadFile, File, Form
from fastapi.responses import FileResponse, JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from datetime import datetime
import os
import json
import qrcode
from io import BytesIO
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from email.mime.image import MIMEImage
from pathlib import Path
from dotenv import load_dotenv
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

load_dotenv()

app = FastAPI(title="Visitor Management System")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SMTP_SERVER = os.getenv("SMTP_SERVER", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", 587))
SMTP_USER = os.getenv("SMTP_USER")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD")
SENDER_EMAIL = os.getenv("SENDER_EMAIL")
COMPANY_NAME = os.getenv("COMPANY_NAME", "Our Company")

logger.info(f"SMTP Configuration:")
logger.info(f"  Server: {SMTP_SERVER}")
logger.info(f"  Port: {SMTP_PORT}")
logger.info(f"  User: {SMTP_USER}")
logger.info(f"  Password length: {len(SMTP_PASSWORD) if SMTP_PASSWORD else 0} characters")
logger.info(f"  Sender Email: {SENDER_EMAIL}")
logger.info(f"  Company Name: {COMPANY_NAME}")

DATA_FILE = "visitors.json"
QR_CODES_DIR = "qr_codes"

if not os.path.exists(QR_CODES_DIR):
    os.makedirs(QR_CODES_DIR)

class Visitor(BaseModel):
    name: str
    email: EmailStr
    phone: str
    company: str
    purpose: str
    date: str = None

class VisitorResponse(BaseModel):
    id: str
    name: str
    email: str
    phone: str
    company: str
    purpose: str
    date: str
    qr_code_url: str

def load_visitors():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, 'r') as f:
            return json.load(f)
    return []

def save_visitors(visitors):
    with open(DATA_FILE, 'w') as f:
        json.dump(visitors, f, indent=2)

def generate_qr_code(visitor_id: str, visitor_name: str) -> str:
    qr = qrcode.QRCode(version=1, box_size=10, border=5)
    qr.add_data(f"VISITOR_ID:{visitor_id}|NAME:{visitor_name}")
    qr.make(fit=True)
    
    img = qr.make_image(fill_color="black", back_color="white")
    qr_path = os.path.join(QR_CODES_DIR, f"{visitor_id}.png")
    img.save(qr_path)
    
    return qr_path

def send_confirmation_email(visitor: dict, qr_code_path: str):
    try:
        logger.info(f"\n=== SENDING EMAIL ===")
        logger.info(f"To: {visitor['email']}")
        logger.info(f"From: {SENDER_EMAIL}")
        logger.info(f"SMTP User: {SMTP_USER}")
        logger.info(f"SMTP Server: {SMTP_SERVER}:{SMTP_PORT}")
        logger.info(f"Password set: {bool(SMTP_PASSWORD)}")
        logger.info(f"Password length: {len(SMTP_PASSWORD) if SMTP_PASSWORD else 0}")
        
        msg = MIMEMultipart('related')
        msg['Subject'] = f"Visitor Confirmation - {COMPANY_NAME}"
        msg['From'] = SENDER_EMAIL
        msg['To'] = visitor['email']
        logger.info(f"Email headers created")
        
        html_body = f"""
        <html>
            <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: linear-gradient(135deg, #0066cc 0%, #0099ff 100%); padding: 20px; margin: 0;">
                <div style="max-width: 700px; margin: 0 auto;">
                    <!-- Professional Visitor Card -->
                    <div style="background-color: white; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 40px rgba(0, 102, 204, 0.2); margin-bottom: 20px;">
                        <!-- Card Header -->
                        <div style="background: linear-gradient(135deg, #0066cc 0%, #0099ff 100%); color: white; padding: 30px; text-align: center;">
                            <h1 style="margin: 0; font-size: 28px; font-weight: 700;">🏢 VISITOR PASS</h1>
                            <p style="margin: 8px 0 0 0; font-size: 14px; opacity: 0.95;">{COMPANY_NAME}</p>
                        </div>
                        
                        <!-- Card Body -->
                        <div style="padding: 30px;">
                            <p style="color: #2c3e50; font-size: 16px; margin: 0 0 20px 0;">Dear <strong>{visitor['name']}</strong>,</p>
                            
                            <p style="color: #555; font-size: 14px; line-height: 1.8; margin: 0 0 25px 0;">
                                Thank you for visiting {COMPANY_NAME}! Your visitor registration has been confirmed. Please present this pass at the reception desk upon arrival.
                            </p>
                            
                            <!-- Visitor Details Card -->
                            <div style="background: linear-gradient(135deg, #f0f6ff 0%, #e6f2ff 100%); padding: 20px; border-radius: 8px; border-left: 4px solid #0066cc; margin: 25px 0;">
                                <h3 style="color: #0066cc; margin: 0 0 15px 0; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Visitor Information</h3>
                                <table style="width: 100%; border-collapse: collapse;">
                                    <tr>
                                        <td style="padding: 8px 0; color: #666; font-weight: 600; width: 35%;">Visitor ID:</td>
                                        <td style="padding: 8px 0; color: #333; font-weight: 700;">{visitor['id']}</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 8px 0; color: #666; font-weight: 600;">Name:</td>
                                        <td style="padding: 8px 0; color: #333;">{visitor['name']}</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 8px 0; color: #666; font-weight: 600;">Company:</td>
                                        <td style="padding: 8px 0; color: #333;">{visitor['company']}</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 8px 0; color: #666; font-weight: 600;">Purpose:</td>
                                        <td style="padding: 8px 0; color: #333;">{visitor['purpose']}</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 8px 0; color: #666; font-weight: 600;">Date & Time:</td>
                                        <td style="padding: 8px 0; color: #333;">{visitor['date']}</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 8px 0; color: #666; font-weight: 600;">Contact:</td>
                                        <td style="padding: 8px 0; color: #333;">{visitor['phone']}</td>
                                    </tr>
                                </table>
                            </div>
                            
                            <!-- QR Code Section -->
                            <div style="text-align: center; margin: 30px 0; padding: 20px; background-color: #f8f9fa; border-radius: 8px;">
                                <p style="color: #0066cc; font-weight: 700; margin: 0 0 15px 0; font-size: 13px; text-transform: uppercase; letter-spacing: 1px;">Scan for Details</p>
                                <img src="cid:qrcode" alt="QR Code" style="width: 180px; height: 180px; border: 3px solid #0066cc; padding: 10px; background-color: white; border-radius: 6px;">
                                <p style="color: #666; font-size: 12px; margin: 12px 0 0 0;">Present this pass at reception</p>
                            </div>
                        </div>
                        
                        <!-- Card Footer -->
                        <div style="background-color: #2c3e50; color: white; padding: 15px; text-align: center; font-size: 12px;">
                            <p style="margin: 0;">Valid for the date and time specified above</p>
                            <p style="margin: 4px 0 0 0;">For assistance, contact reception desk</p>
                        </div>
                    </div>
                    
                    <!-- Footer Message -->
                    <p style="color: white; font-size: 12px; text-align: center; margin: 20px 0 0 0;">
                        This is an automated message. Please do not reply to this email.
                    </p>
                </div>
            </body>
        </html>
        """
        
        msg_alternative = MIMEMultipart('alternative')
        msg.attach(msg_alternative)
        msg_alternative.attach(MIMEText(html_body, 'html'))
        
        with open(qr_code_path, 'rb') as attachment:
            img = MIMEImage(attachment.read())
            img.add_header('Content-ID', '<qrcode>')
            img.add_header('Content-Disposition', 'inline', filename='qrcode.png')
            msg.attach(img)
        
        logger.info(f"Connecting to SMTP server: {SMTP_SERVER}:{SMTP_PORT}")
        with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
            logger.info(f"Connected to SMTP server")
            logger.info(f"Starting TLS...")
            server.starttls()
            logger.info(f"TLS started")
            logger.info(f"Logging in with user: {SMTP_USER}")
            server.login(SMTP_USER, SMTP_PASSWORD)
            logger.info(f"Login successful")
            logger.info(f"Sending message...")
            server.send_message(msg)
            logger.info(f"Message sent successfully")
        
        logger.info(f"=== EMAIL SENT SUCCESSFULLY ===")
        return True
    except Exception as e:
        logger.error(f"=== ERROR SENDING EMAIL ===")
        logger.error(f"Error type: {type(e).__name__}")
        logger.error(f"Error message: {e}")
        logger.error(f"SMTP_USER: {SMTP_USER}")
        logger.error(f"SMTP_SERVER: {SMTP_SERVER}")
        logger.error(f"SMTP_PORT: {SMTP_PORT}")
        logger.error(f"Password length: {len(SMTP_PASSWORD) if SMTP_PASSWORD else 0}")
        print(f"Error sending email: {e}")
        return False

@app.get("/")
def read_root():
    return {"message": "Visitor Management System API"}

@app.post("/api/visitors", response_model=VisitorResponse)
async def create_visitor(visitor: Visitor):
    visitors = load_visitors()
    
    visitor_id = f"VIS{len(visitors) + 1:05d}"
    
    if visitor.date is None:
        visitor.date = datetime.now().strftime("%Y-%m-%d %H:%M")
    
    visitor_data = {
        "id": visitor_id,
        "name": visitor.name,
        "email": visitor.email,
        "phone": visitor.phone,
        "company": visitor.company,
        "purpose": visitor.purpose,
        "date": visitor.date
    }
    
    qr_code_path = generate_qr_code(visitor_id, visitor.name)
    
    send_confirmation_email(visitor_data, qr_code_path)
    
    visitors.append(visitor_data)
    save_visitors(visitors)
    
    return VisitorResponse(
        **visitor_data,
        qr_code_url=f"/api/qrcode/{visitor_id}"
    )

@app.get("/api/visitors")
def get_visitors():
    visitors = load_visitors()
    return [
        {
            **v,
            "qr_code_url": f"/api/qrcode/{v['id']}"
        }
        for v in visitors
    ]

@app.get("/api/visitors/{visitor_id}")
def get_visitor(visitor_id: str):
    visitors = load_visitors()
    visitor = next((v for v in visitors if v['id'] == visitor_id), None)
    
    if not visitor:
        raise HTTPException(status_code=404, detail="Visitor not found")
    
    return {
        **visitor,
        "qr_code_url": f"/api/qrcode/{visitor_id}"
    }

@app.get("/api/qrcode/{visitor_id}")
def get_qrcode(visitor_id: str):
    qr_path = os.path.join(QR_CODES_DIR, f"{visitor_id}.png")
    
    if not os.path.exists(qr_path):
        raise HTTPException(status_code=404, detail="QR code not found")
    
    return FileResponse(qr_path, media_type="image/png")

@app.delete("/api/visitors/{visitor_id}")
def delete_visitor(visitor_id: str):
    visitors = load_visitors()
    visitors = [v for v in visitors if v['id'] != visitor_id]
    save_visitors(visitors)
    
    qr_path = os.path.join(QR_CODES_DIR, f"{visitor_id}.png")
    if os.path.exists(qr_path):
        os.remove(qr_path)
    
    return {"message": "Visitor deleted successfully"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="192.168.5.28", port=5050)
