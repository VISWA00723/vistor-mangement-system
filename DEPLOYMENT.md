# Deployment Guide - Visitor Management System

## Local Development

### Prerequisites
- Python 3.8+
- Node.js 14+
- npm or yarn

### Development Setup
```bash
# Backend
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your credentials
python main.py

# Frontend (new terminal)
cd frontend
npm install
npm start
```

### Development URLs
- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs

---

## Production Deployment

### Backend Deployment

#### Option 1: Heroku

1. **Install Heroku CLI**
```bash
# Download from https://devcenter.heroku.com/articles/heroku-cli
```

2. **Create Procfile**
```
web: gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app
```

3. **Update requirements.txt**
```bash
pip install gunicorn
pip freeze > requirements.txt
```

4. **Deploy**
```bash
heroku login
heroku create your-app-name
git push heroku main
heroku config:set SMTP_USER=your-email@gmail.com
heroku config:set SMTP_PASSWORD=your-app-password
heroku config:set SENDER_EMAIL=your-email@gmail.com
heroku config:set COMPANY_NAME="Your Company"
```

#### Option 2: AWS EC2

1. **Launch EC2 Instance**
   - Ubuntu 20.04 LTS
   - t2.micro (free tier)
   - Security group: Allow ports 80, 443, 22

2. **Install Dependencies**
```bash
sudo apt update
sudo apt install python3-pip python3-venv nginx
cd /home/ubuntu
git clone your-repo
cd testemail/backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
pip install gunicorn
```

3. **Create Systemd Service**
```bash
sudo nano /etc/systemd/system/visitor-api.service
```

```ini
[Unit]
Description=Visitor Management API
After=network.target

[Service]
User=ubuntu
WorkingDirectory=/home/ubuntu/testemail/backend
Environment="PATH=/home/ubuntu/testemail/backend/venv/bin"
ExecStart=/home/ubuntu/testemail/backend/venv/bin/gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app --bind 0.0.0.0:8000
Restart=always

[Install]
WantedBy=multi-user.target
```

4. **Start Service**
```bash
sudo systemctl daemon-reload
sudo systemctl start visitor-api
sudo systemctl enable visitor-api
```

5. **Configure Nginx**
```bash
sudo nano /etc/nginx/sites-available/default
```

```nginx
server {
    listen 80 default_server;
    server_name _;

    location /api {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
    }
}
```

6. **Enable SSL (Let's Encrypt)**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

#### Option 3: DigitalOcean App Platform

1. **Connect GitHub**
   - Push code to GitHub
   - Connect DigitalOcean to GitHub

2. **Create App**
   - Select repository
   - Choose Python runtime
   - Set environment variables

3. **Deploy**
   - DigitalOcean handles deployment
   - Auto-scaling available
   - SSL included

### Frontend Deployment

#### Option 1: Netlify

1. **Build**
```bash
cd frontend
npm run build
```

2. **Connect to Netlify**
   - Push to GitHub
   - Connect Netlify to GitHub
   - Select repository
   - Build command: `npm run build`
   - Publish directory: `build`

3. **Environment Variables**
   - Set `REACT_APP_API_URL` to production backend

4. **Deploy**
   - Netlify auto-deploys on push

#### Option 2: Vercel

1. **Build**
```bash
cd frontend
npm run build
```

2. **Connect to Vercel**
   - Import project from GitHub
   - Select framework: Create React App
   - Deploy

3. **Environment Variables**
   - Add `REACT_APP_API_URL`

#### Option 3: AWS S3 + CloudFront

1. **Build**
```bash
cd frontend
npm run build
```

2. **Create S3 Bucket**
```bash
aws s3 mb s3://your-bucket-name
```

3. **Upload Build**
```bash
aws s3 sync build/ s3://your-bucket-name/
```

4. **Create CloudFront Distribution**
   - Origin: S3 bucket
   - Enable HTTPS
   - Set default root object to index.html

5. **Update API URL**
   - Point to production backend

---

## Database Migration

### From JSON to PostgreSQL

1. **Install PostgreSQL**
```bash
pip install psycopg2-binary sqlalchemy
```

2. **Create Models**
```python
from sqlalchemy import Column, String, DateTime
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class Visitor(Base):
    __tablename__ = "visitors"
    
    id = Column(String, primary_key=True)
    name = Column(String)
    email = Column(String)
    phone = Column(String)
    company = Column(String)
    purpose = Column(String)
    date = Column(DateTime)
```

3. **Update main.py**
```python
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

DATABASE_URL = os.getenv("DATABASE_URL")
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)
```

4. **Migrate Data**
```python
# Script to migrate from JSON to PostgreSQL
import json
from sqlalchemy.orm import Session

with open('visitors.json') as f:
    visitors = json.load(f)

db = SessionLocal()
for v in visitors:
    visitor = Visitor(**v)
    db.add(visitor)
db.commit()
```

---

## Environment Variables

### Backend Production
```
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SENDER_EMAIL=your-email@gmail.com
COMPANY_NAME=Your Company Name
DATABASE_URL=postgresql://user:password@host:5432/db
ENVIRONMENT=production
DEBUG=false
```

### Frontend Production
```
REACT_APP_API_URL=https://api.yourdomain.com
REACT_APP_ENVIRONMENT=production
```

---

## SSL/HTTPS Setup

### Let's Encrypt (Free)

1. **Install Certbot**
```bash
sudo apt install certbot python3-certbot-nginx
```

2. **Generate Certificate**
```bash
sudo certbot certonly --nginx -d yourdomain.com
```

3. **Auto-renewal**
```bash
sudo systemctl enable certbot.timer
sudo systemctl start certbot.timer
```

### AWS Certificate Manager

1. **Request Certificate**
   - AWS Console > Certificate Manager
   - Request public certificate
   - Validate domain

2. **Attach to Load Balancer**
   - Create Application Load Balancer
   - Attach certificate
   - Route to backend

---

## Monitoring & Logging

### Backend Logging

```python
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@app.post("/api/visitors")
async def create_visitor(visitor: Visitor):
    logger.info(f"Registering visitor: {visitor.name}")
    # ...
    logger.info(f"Email sent to: {visitor.email}")
```

### Frontend Error Tracking

```javascript
// Sentry integration
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production"
});
```

### Monitoring Tools
- **Sentry**: Error tracking
- **DataDog**: Infrastructure monitoring
- **New Relic**: Performance monitoring
- **CloudWatch**: AWS logging

---

## Performance Optimization

### Backend
- Use connection pooling
- Cache frequently accessed data
- Optimize database queries
- Use CDN for static files
- Enable gzip compression

### Frontend
- Code splitting
- Lazy loading
- Image optimization
- Minification
- Service workers

### Caching
```python
from fastapi_cache2 import FastAPICache2
from fastapi_cache2.backends.redis import RedisBackend

@app.get("/api/visitors")
@cached(namespace="visitors", expire=300)
async def get_visitors():
    # ...
```

---

## Backup & Recovery

### Backup Strategy

1. **Daily Backups**
```bash
# Backup visitors.json
cp backend/visitors.json backup/visitors_$(date +%Y%m%d).json

# Backup QR codes
tar -czf backup/qr_codes_$(date +%Y%m%d).tar.gz backend/qr_codes/
```

2. **Database Backups**
```bash
# PostgreSQL backup
pg_dump -U user -h host database > backup.sql
```

3. **Automated Backups**
   - AWS S3 lifecycle policies
   - Google Cloud Storage
   - Azure Backup

### Recovery Process

1. **Restore from Backup**
```bash
# Restore visitors.json
cp backup/visitors_20240115.json backend/visitors.json

# Restore QR codes
tar -xzf backup/qr_codes_20240115.tar.gz -C backend/
```

2. **Verify Data**
   - Check file integrity
   - Verify all records
   - Test functionality

---

## Scaling

### Horizontal Scaling

1. **Load Balancer**
   - AWS ELB / ALB
   - Nginx
   - HAProxy

2. **Multiple Backend Instances**
   - Docker containers
   - Kubernetes
   - Auto-scaling groups

3. **Database Replication**
   - Master-slave setup
   - Read replicas
   - Sharding

### Vertical Scaling

1. **Increase Server Resources**
   - More CPU
   - More RAM
   - Faster storage

2. **Optimize Code**
   - Profile performance
   - Optimize queries
   - Cache results

---

## Security Checklist

- [ ] HTTPS enabled
- [ ] Environment variables secured
- [ ] Database credentials encrypted
- [ ] API rate limiting
- [ ] Input validation
- [ ] SQL injection prevention
- [ ] XSS protection
- [ ] CORS properly configured
- [ ] Regular security updates
- [ ] Backup strategy in place
- [ ] Monitoring enabled
- [ ] Error logging configured

---

## Troubleshooting Deployment

### Backend Won't Start
```bash
# Check logs
journalctl -u visitor-api -n 50

# Verify environment variables
env | grep SMTP

# Test SMTP connection
python -c "import smtplib; smtplib.SMTP('smtp.gmail.com', 587)"
```

### Frontend Won't Connect
```bash
# Check API URL
echo $REACT_APP_API_URL

# Test API connectivity
curl https://api.yourdomain.com/api/visitors

# Check CORS headers
curl -i https://api.yourdomain.com/api/visitors
```

### Email Not Sending
```bash
# Check SMTP credentials
python -c "import smtplib; s = smtplib.SMTP('smtp.gmail.com', 587); s.login('user', 'pass')"

# Check firewall
telnet smtp.gmail.com 587

# Review logs
tail -f /var/log/mail.log
```

---

## Maintenance

### Regular Tasks
- Update dependencies monthly
- Review and rotate logs
- Monitor disk space
- Check backup integrity
- Review security updates
- Performance monitoring

### Scheduled Maintenance
- Database optimization
- Cache clearing
- Log rotation
- Certificate renewal
- Dependency updates

---

## Rollback Procedure

1. **Identify Issue**
   - Check monitoring alerts
   - Review recent changes

2. **Prepare Rollback**
   - Get previous version
   - Prepare database migration

3. **Execute Rollback**
```bash
git revert <commit-hash>
git push
# Redeploy
```

4. **Verify**
   - Test functionality
   - Check logs
   - Monitor performance

---

## Cost Estimation

### Monthly Costs (Approximate)

**Small Deployment:**
- Backend (Heroku): $7/month
- Frontend (Netlify): Free
- Database (PostgreSQL): $15/month
- Email (Gmail): Free
- **Total**: ~$22/month

**Medium Deployment:**
- Backend (AWS EC2): $10/month
- Frontend (CloudFront): $5/month
- Database (RDS): $50/month
- Email (SendGrid): $20/month
- **Total**: ~$85/month

**Large Deployment:**
- Backend (Auto-scaling): $100+/month
- Frontend (CDN): $50+/month
- Database (Multi-AZ): $200+/month
- Email (Transactional): $50+/month
- Monitoring: $50+/month
- **Total**: $450+/month

---

## Support & Resources

- FastAPI Docs: https://fastapi.tiangolo.com/
- React Docs: https://react.dev/
- Heroku Docs: https://devcenter.heroku.com/
- AWS Docs: https://docs.aws.amazon.com/
- PostgreSQL Docs: https://www.postgresql.org/docs/

---

This deployment guide covers various options for deploying the Visitor Management System. Choose the option that best fits your needs and budget.
