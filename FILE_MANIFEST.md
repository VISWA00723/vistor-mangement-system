# File Manifest - Visitor Management System

## Project Root Files

| File | Purpose |
|------|---------|
| `README.md` | Main project documentation |
| `QUICKSTART.md` | 5-minute quick start guide |
| `SETUP_GUIDE.md` | Detailed setup and configuration |
| `PROJECT_SUMMARY.md` | Complete project overview |
| `FILE_MANIFEST.md` | This file - complete file listing |
| `start.bat` | Windows startup script |
| `start.sh` | Unix/Mac startup script |
| `.gitignore` | Git ignore rules |

## Backend Files (`backend/`)

### Core Application
| File | Purpose | Lines |
|------|---------|-------|
| `main.py` | FastAPI application with all endpoints | ~350 |
| `requirements.txt` | Python package dependencies | 9 |
| `.env.example` | Environment variables template | 7 |
| `README.md` | Backend documentation | 50+ |

### Generated Directories (Auto-created)
| Directory | Purpose |
|-----------|---------|
| `qr_codes/` | Generated QR code images |
| `venv/` | Python virtual environment |
| `visitors.json` | Visitor data storage |

## Frontend Files (`frontend/`)

### Configuration
| File | Purpose |
|------|---------|
| `package.json` | Node.js dependencies and scripts |
| `README.md` | Frontend documentation |

### Source Code (`src/`)
| File | Purpose | Lines |
|------|---------|-------|
| `index.js` | React entry point | 10 |
| `App.js` | Main app component with state management | ~100 |
| `App.css` | Global app styling | ~100 |

### Components (`src/components/`)
| File | Purpose | Lines |
|------|---------|-------|
| `VisitorForm.js` | Visitor registration form | ~120 |
| `VisitorForm.css` | Form styling | ~120 |
| `VisitorList.js` | Visitor list display | ~80 |
| `VisitorList.css` | List styling | ~150 |
| `VisitorCard.js` | Printable visitor card | ~100 |
| `VisitorCard.css` | Card styling (print-optimized) | ~200 |

### Public Files (`public/`)
| File | Purpose |
|------|---------|
| `index.html` | HTML entry point |

### Generated Directories (Auto-created)
| Directory | Purpose |
|-----------|---------|
| `node_modules/` | Node.js dependencies |
| `build/` | Production build output |

## File Sizes Summary

### Backend
- `main.py`: ~350 lines
- `requirements.txt`: 9 lines
- `.env.example`: 7 lines
- **Total Python Code**: ~366 lines

### Frontend
- React Components: ~600 lines
- CSS Styling: ~570 lines
- Configuration: ~50 lines
- **Total Frontend Code**: ~1,220 lines

### Documentation
- README.md: ~200 lines
- QUICKSTART.md: ~80 lines
- SETUP_GUIDE.md: ~250 lines
- PROJECT_SUMMARY.md: ~400 lines
- FILE_MANIFEST.md: ~150 lines
- **Total Documentation**: ~1,080 lines

## Key Features by File

### Backend (`main.py`)
- FastAPI app initialization
- CORS middleware setup
- Visitor model (Pydantic)
- QR code generation function
- Email sending function with HTML template
- 5 REST endpoints:
  - POST /api/visitors
  - GET /api/visitors
  - GET /api/visitors/{id}
  - GET /api/qrcode/{id}
  - DELETE /api/visitors/{id}
- JSON file operations
- Error handling

### Frontend Components

**VisitorForm.js**
- Form with 5 fields
- Real-time validation
- Error message display
- Loading state
- Submit handler

**VisitorList.js**
- Grid layout display
- Visitor cards with details
- Action buttons (view, delete)
- Empty state
- Loading state
- Refresh functionality

**VisitorCard.js**
- Professional card layout
- Company branding section
- Visitor details display
- QR code generation (client-side)
- Print button
- Visitor information summary

### Styling
- Gradient backgrounds (purple/blue)
- Responsive grid layouts
- Mobile-first design
- Print-optimized styles
- Smooth animations
- Professional color scheme

## Dependencies

### Backend (Python)
```
fastapi==0.104.1
uvicorn==0.24.0
python-multipart==0.0.6
pydantic==2.5.0
python-dotenv==1.0.0
qrcode==7.4.2
pillow==10.1.0
aiofiles==23.2.1
email-validator==2.1.0
```

### Frontend (Node.js)
```
react==18.2.0
react-dom==18.2.0
react-scripts==5.0.1
axios==1.6.2
qrcode.react==1.0.1
lucide-react==0.292.0
```

## Configuration Files

### `.env.example`
Template for environment variables:
- SMTP_SERVER
- SMTP_PORT
- SMTP_USER
- SMTP_PASSWORD
- SENDER_EMAIL
- COMPANY_NAME
- DATABASE_URL

### `package.json`
- Project metadata
- Dependencies
- Scripts (start, build, test)
- ESLint configuration
- Browser list

### `requirements.txt`
- Python package versions
- All dependencies pinned

## Documentation Structure

1. **README.md** - Start here
   - Project overview
   - Quick start
   - Features
   - Configuration
   - Troubleshooting

2. **QUICKSTART.md** - 5-minute setup
   - Email configuration
   - Backend startup
   - Frontend startup
   - Testing

3. **SETUP_GUIDE.md** - Detailed setup
   - System requirements
   - Step-by-step installation
   - Using the application
   - Troubleshooting
   - Advanced configuration

4. **PROJECT_SUMMARY.md** - Complete overview
   - Technology stack
   - File structure
   - API endpoints
   - Workflow
   - Features in detail

5. **FILE_MANIFEST.md** - This file
   - Complete file listing
   - File purposes
   - Dependencies
   - Feature mapping

## Data Flow

### Visitor Registration
```
Frontend Form
    ↓
Validation (Frontend)
    ↓
POST /api/visitors
    ↓
Backend Validation (Pydantic)
    ↓
Generate Visitor ID
    ↓
Generate QR Code
    ↓
Send Email (SMTP)
    ↓
Save to visitors.json
    ↓
Return response
    ↓
Frontend displays card
```

### Email Sending
```
Visitor Data
    ↓
Generate QR Code Image
    ↓
Create HTML Template
    ↓
Attach QR Code
    ↓
Connect to SMTP
    ↓
Send Email
    ↓
Log result
```

### Visitor Card Printing
```
View Card Page
    ↓
Display Visitor Details
    ↓
Generate QR Code (Client-side)
    ↓
Print Button Click
    ↓
Browser Print Dialog
    ↓
Print to Printer/PDF
```

## Customization Points

### Easy to Customize
- Company name (`.env`)
- Email template (`main.py`)
- Card layout (`VisitorCard.js`)
- Color scheme (`App.css`)
- Form fields (`VisitorForm.js`)

### Moderate Customization
- Add database (modify `main.py`)
- Add authentication (add middleware)
- Add more endpoints (extend `main.py`)
- Add more components (extend React)

### Advanced Customization
- Change email provider
- Implement visitor check-in/out
- Add reporting features
- Multi-company support
- Mobile app version

## File Permissions

- Python files: Executable
- JSON files: Read/Write
- QR code directory: Read/Write
- `.env` file: Read only (keep secure)
- Frontend files: Read only

## Backup Recommendations

- `backend/visitors.json` - Contains all visitor data
- `backend/qr_codes/` - Contains QR code images
- `.env` - Contains email credentials (IMPORTANT)

## Version Control

- `.gitignore` excludes:
  - `venv/` and `node_modules/`
  - `.env` file
  - `visitors.json`
  - `qr_codes/` directory
  - Build artifacts

## Total Project Statistics

- **Total Files**: 30+
- **Total Lines of Code**: ~1,586
- **Total Documentation**: ~1,080 lines
- **Languages**: Python, JavaScript, CSS, HTML
- **Dependencies**: 18 total (9 Python, 6 Node.js)
- **API Endpoints**: 5
- **React Components**: 3
- **CSS Files**: 4

## Getting Started

1. Read `README.md` for overview
2. Follow `QUICKSTART.md` for 5-minute setup
3. Refer to `SETUP_GUIDE.md` for detailed help
4. Check `PROJECT_SUMMARY.md` for features
5. Use this manifest to find specific files

---

Last Updated: 2024
Project: Visitor Management System
Status: Production Ready ✅
