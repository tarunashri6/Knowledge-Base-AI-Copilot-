# Knowledge-Base AI Copilot

A full-stack application for document management and AI-powered chat with local Ollama integration.

**Status**: Phase 7 - Production Ready

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Knowledge Base & Documents](#knowledge-base--documents)
- [Chat & RAG Integration](#chat--rag-integration)
- [Authentication](#authentication)
- [API Overview](#api-overview)
- [AI/RAG Integration Boundary](#airag-integration-boundary)
- [Troubleshooting](#troubleshooting)
- [Project Structure](#project-structure)
- [Development](#development)
- [Deployment](#deployment)

---

## 📌 Project Overview

Knowledge-Base AI Copilot is a full-stack web application that combines:

1. **User Authentication**: JWT-based login/signup with role-based access control (Admin, Employee, Viewer)
2. **Knowledge Base**: Upload and manage documents (PDF, DOCX, TXT, Markdown) with automatic processing
3. **Chat Interface**: Interactive AI chat powered by local Ollama models
4. **RAG Integration**: Retrieval-Augmented Generation for document-aware AI responses
5. **Dashboard**: Statistics, document management, conversation history
6. **Comprehensive Security**: Input validation, authorization enforcement, secure error handling

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React + Vite)                  │
│                   - Authentication Pages                    │
│                   - Chat Interface                          │
│                   - Knowledge Base Manager                  │
│                   - Dashboard                               │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ HTTP/HTTPS
                       │ (CORS-protected)
                       ↓
┌─────────────────────────────────────────────────────────────┐
│              Backend API (FastAPI + SQLAlchemy)             │
│  ┌────────────────┐  ┌────────────────┐  ┌──────────────┐  │
│  │ Authentication │  │ Document Mgmt  │  │ Chat Routes  │  │
│  └────────────────┘  └────────────────┘  └──────────────┘  │
│           │                  │                    │         │
│           └──────────────────┼────────────────────┘         │
│                              │                              │
│                     ┌────────▼────────┐                    │
│                     │    Database     │                    │
│                     │    (SQLite)     │                    │
│                     └─────────────────┘                    │
│                              │                              │
│                     ┌────────▼────────┐                    │
│                     │   File Storage  │                    │
│                     │   (/uploads)    │                    │
│                     └─────────────────┘                    │
└───────────────────────────────┬──────────────────────────────┘
                                │
                    ┌───────────┴───────────┐
                    │                       │
                    ↓                       ↓
        ┌──────────────────┐    ┌──────────────────────┐
        │  Ollama Instance │    │  RAG/Embedding Svc  │
        │  (LLM Models)    │    │  (ChromaDB, etc.)    │
        │  - llama3.2:3b   │    │  - nomic-embed-text  │
        │  - Chat model    │    │  - Vector search     │
        │  - Completions   │    │  - Document retrieval│
        └──────────────────┘    └──────────────────────┘
```

---

## 🔧 Prerequisites

### Frontend
- **Node.js** 18.x or higher
- **npm** or **yarn** package manager

### Backend
- **Python** 3.10 or higher
- **pip** package manager
- **SQLite** (included with Python)

### AI/RAG
- **Ollama** (for local LLM) - [Install from ollama.ai](https://ollama.ai)
- At least one model pulled:
  ```bash
  ollama pull llama3.2:3b
  ollama pull nomic-embed-text
  ```

---

## 📦 Installation

### 1. Clone Repository

```bash
git clone <repository-url>
cd Knowledge-Base-AI-Copilot
```

### 2. Setup Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and configure values for your environment:

```bash
# Essential variables
SECRET_KEY=your-secure-random-key
ENVIRONMENT=development
VITE_API_BASE_URL=http://localhost:8000
VITE_FRONTEND_URL=http://localhost:5173
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file for frontend (optional, uses parent .env or Vite defaults)
# Frontend reads VITE_* variables automatically
```

### 4. Backend Setup

```bash
cd backend

# Create Python virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 5. Database Setup

The database is automatically created on first backend startup. No manual migration needed.

```bash
# (Backend will create sqlite:///./sql_app.db on startup)
```

---

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the project root (based on `.env.example`):

```env
# BACKEND CONFIGURATION
SECRET_KEY=your-secure-random-key-here
ENVIRONMENT=development
COOKIE_SECURE=false
DATABASE_URL=sqlite:///./sql_app.db
UPLOAD_DIR=./uploads

# FRONTEND CONFIGURATION
VITE_API_BASE_URL=http://localhost:8000
VITE_FRONTEND_URL=http://localhost:5173

# CORS CONFIGURATION
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173,http://localhost:3000

# RAG/AI CONFIGURATION
OLLAMA_API_URL=http://localhost:11434
OLLAMA_CHAT_MODEL=llama3.2:3b
OLLAMA_EMBED_MODEL=nomic-embed-text

# OPTIONAL
LOG_LEVEL=INFO
API_PORT=8000
FRONTEND_PORT=5173
```

### Production Configuration

For production deployment:

1. **Generate a secure SECRET_KEY**:
   ```bash
   python -c "import secrets; print(secrets.token_urlsafe(32))"
   ```

2. **Set production environment variables**:
   ```env
   ENVIRONMENT=production
   COOKIE_SECURE=true
   SECRET_KEY=<generated-secure-key>
   DATABASE_URL=<production-database-url>
   VITE_API_BASE_URL=https://your-domain.com/api
   CORS_ORIGINS=https://your-domain.com
   ```

3. **Enable HTTPS/TLS** on your production server

---

## 🚀 Running the Application

### Option 1: Development Mode (Local)

**Terminal 1 - Ollama (if running locally)**:
```bash
ollama serve
# Ollama will listen on http://localhost:11434
```

**Terminal 2 - Backend**:
```bash
cd backend
# Activate venv if not already active
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

Backend will be available at `http://localhost:8000`  
API docs at `http://localhost:8000/docs`

**Terminal 3 - Frontend**:
```bash
cd frontend
npm run dev
```

Frontend will be available at `http://localhost:5173`

### Option 2: Production Build

**Build Frontend**:
```bash
cd frontend
npm run build
# Output in frontend/dist/
```

**Start Backend**:
```bash
cd backend
python -m uvicorn main:app --host 0.0.0.0 --port 8000
```

Serve `frontend/dist/` as static files with your web server (Nginx, Apache, etc.)

---

## 📚 Knowledge Base & Documents

### Supported File Types

- **PDF** (.pdf) - Extracted using PyPDF
- **Word** (.docx) - Extracted using python-docx
- **Text** (.txt) - Plain text files
- **Markdown** (.md) - Markdown documents

### Upload Process

1. Navigate to **Knowledge Base** page
2. Click **Upload** or drag-and-drop files
3. Select supported file type
4. Wait for processing (automatic chunking and embedding)
5. Document appears in list when ready

### Document Management

- **Search**: Filter documents by name
- **Sort**: By date, name, or size
- **Delete**: Remove documents (irreversible)
- **View Details**: See chunk information and metadata

### Storage

- Documents stored in `./uploads/user_N/` directories
- Each user's documents isolated in separate directory
- Automatic cleanup on deletion

---

## 💬 Chat & RAG Integration

### Chat Features

1. **Normal Chat**: Ask questions, get AI responses
2. **RAG-Enabled Chat**: Ask questions about uploaded documents
3. **Conversation History**: View past conversations
4. **Source Citations**: See which documents were used (when RAG enabled)

### RAG (Retrieval-Augmented Generation)

The application integrates with ChromaDB and embedding models to:

1. **Extract Knowledge**: From uploaded documents
2. **Create Embeddings**: Vector representations of text chunks
3. **Retrieve Relevant Chunks**: When you ask a question
4. **Augment Prompts**: Include relevant context in AI queries
5. **Generate Answers**: LLM generates better-informed responses

### Using RAG

- Toggle **Knowledge Base RAG** button in Chat
- **RAG ON**: AI searches documents for relevant context
- **RAG OFF**: Standard AI chat without document context

---

## 🔐 Authentication

### User Roles

| Role | Capabilities |
|------|-------------|
| **Admin** | Full access, view all users' data, manage system |
| **Employee** | Create chats, upload documents, normal access |
| **Viewer** | Read-only access to own conversations and documents |

### Login/Signup

1. **New Users**: Click "Sign Up"
   - Enter name, email, password (8+ chars, mixed case, number, special char)
   - Select role (usually "Employee" for regular users)
   - Click "Create Account"

2. **Existing Users**: Click "Sign In"
   - Enter email and password
   - Optional: Check "Remember Me" to stay logged in

3. **Password Reset**: Not yet implemented (see troubleshooting)

### Session Management

- Access tokens: 15 minutes (auto-refreshed)
- Refresh tokens: 7 days (HttpOnly cookies)
- Automatic logout when tokens expire

---

## 📡 API Overview

### Base URL
```
http://localhost:8000
```

### Interactive Documentation

Visit `http://localhost:8000/docs` (Swagger UI) for live API documentation

### Main Endpoints

#### Authentication
```
POST   /signup                 Create account
POST   /login                  Login user
POST   /logout                 Logout user
POST   /refresh                Refresh access token
GET    /me                     Get current user info
```

#### Documents
```
POST   /documents/upload       Upload document
GET    /documents              List user's documents
DELETE /documents/{id}         Delete document
GET    /documents/{id}/chunks  Get document chunks
```

#### Chat
```
POST   /chat                   Send message
GET    /history                Get conversation list
GET    /history/{conv_id}      Get conversation details
DELETE /history/{conv_id}      Delete conversation
```

---

## 🤖 AI/RAG Integration Boundary

### AI/RAG Components (Managed by Another Team)

The following components are owned and maintained separately:

- **Document Text Extraction**
  - PDF parsing
  - DOCX parsing
  - Encoding handling
  
- **Text Chunking**
  - Chunk size optimization
  - Overlap strategies
  - Boundary detection

- **Embeddings Generation**
  - Model selection
  - Vector computation
  - Normalization

- **ChromaDB Integration**
  - Vector storage
  - Database management
  - Persistence

- **Retrieval**
  - Similarity search
  - Top-K selection
  - Relevance scoring

- **Reranking**
  - Result optimization
  - Quality filtering

- **RAG Pipeline**
  - Orchestration
  - Error handling
  - Fallback strategies

- **LLM Integration**
  - Ollama communication
  - Model loading
  - Generation parameters

### Application Integration Points

The application provides:
- **File upload interface** to trigger extraction
- **Document storage** with user ownership
- **API endpoints** to retrieve context chunks
- **Chat interface** to display sources/citations
- **Configuration** for model selection

If you encounter issues with:
- Text extraction quality
- Embedding accuracy
- Retrieval relevance
- LLM response quality
- Model loading

Contact the AI/RAG team with the specific component name above.

---

## 🛠️ Troubleshooting

### Frontend Issues

**"Cannot connect to backend" error**
- Ensure backend is running (`http://localhost:8000`)
- Check `VITE_API_BASE_URL` in `.env` matches backend URL
- Verify CORS configuration in backend

**CORS errors**
- Backend CORS origins must include frontend URL
- Update `CORS_ORIGINS` in `.env` if using different port

**Blank page or nothing loads**
- Check browser console for errors (F12)
- Verify `npm install` completed successfully
- Try: `npm run build` then serve `dist/` folder

**Blank white screen**
- Check `.env` file exists with `VITE_API_BASE_URL`
- Verify backend API is reachable
- Check browser Network tab for failed requests

### Backend Issues

**"Database is locked" error**
- SQLite doesn't support concurrent access well
- For production, use PostgreSQL instead:
  ```
  DATABASE_URL=postgresql://user:password@localhost/dbname
  pip install psycopg2-binary
  ```

**"Port 8000 already in use"**
- Change port: `python -m uvicorn main:app --port 8001`
- Or update `.env`: `API_PORT=8001`

**"Ollama connection refused"**
- Ensure Ollama is running: `ollama serve`
- Check `OLLAMA_API_URL` in `.env`
- Verify models are downloaded: `ollama list`

**"No module named 'xxx'"**
- Activate virtual environment
- Run: `pip install -r requirements.txt`
- Verify Python version 3.10+: `python --version`

### Document Upload Issues

**"Unsupported file type" error**
- Allowed types: PDF, DOCX, TXT, MD only
- Check file extension matches content

**"File exceeds 20MB limit"**
- Maximum file size: 20MB
- Split large files before uploading

**"Empty file" error**
- Ensure file has content
- Re-export/re-save the file

**Documents not appearing in Knowledge Base**
- Wait for processing (automatic chunking)
- Check browser console for errors
- Verify sufficient disk space for `./uploads/`

### Chat & RAG Issues

**No response from AI**
- Ensure Ollama is running and models downloaded
- Check `OLLAMA_API_URL` and model names in `.env`
- Check backend logs for error details

**"No sources found" in RAG mode**
- Ensure documents uploaded and processed
- RAG requires at least one processed document
- Check document status in Knowledge Base

**Slow AI responses**
- Local Ollama model may be running on CPU (slow)
- Use smaller models for faster response
- Check system resources (CPU, RAM)

### Authentication Issues

**"Invalid email or password"**
- Verify email is correct (case-insensitive)
- Ensure password matches exactly
- Check CAPS LOCK

**"Email already registered"**
- Email must be unique
- Try another email or request password reset

**"Access denied" on protected pages**
- Refresh page to re-authenticate
- Clear browser cache/cookies
- Try logging out and back in

### Git/Deployment Issues

**Changes not appearing**
- Verify git branch: `git branch`
- Check changes staged: `git status`
- Ensure pulling latest: `git pull origin main`

**Cannot push changes**
- Verify git credentials configured
- Check repository permissions
- Ensure `.env` is NOT committed (in `.gitignore`)

---

## 📁 Project Structure

```
Knowledge-Base-AI-Copilot/
│
├── .env.example                    # Environment variables template
├── .gitignore                      # Git ignore rules
├── README.md                       # This file
│
├── frontend/                       # React + Vite application
│   ├── public/                    # Static assets
│   ├── src/
│   │   ├── components/            # React components
│   │   │   ├── Chat/             # Chat interface
│   │   │   ├── Layout/           # Main layout
│   │   │   ├── Sidebar/          # Navigation
│   │   │   └── common/           # Shared components
│   │   ├── pages/                # Page components
│   │   ├── routes/               # React Router configuration
│   │   ├── services/             # API calls (axios)
│   │   ├── context/              # React Context (auth)
│   │   ├── hooks/                # Custom hooks
│   │   ├── styles/               # Global styles
│   │   ├── App.jsx               # Main app component
│   │   └── main.jsx              # Entry point
│   ├── package.json              # Frontend dependencies
│   ├── vite.config.js            # Vite build config
│   └── index.html                # HTML template
│
├── backend/                        # FastAPI application
│   ├── auth/                      # Authentication logic
│   │   ├── jwt.py               # JWT token handling
│   │   └── security.py          # Password hashing
│   ├── database/                 # Database configuration
│   │   └── db.py                # SQLAlchemy setup
│   ├── middleware/               # Custom middleware
│   │   └── auth_middleware.py   # JWT validation
│   ├── models/                   # SQLAlchemy ORM models
│   │   ├── user.py             # User model
│   │   ├── document.py         # Document model
│   │   ├── chat.py             # Chat history model
│   │   └── session.py          # Session model
│   ├── routes/                   # API route handlers
│   │   ├── auth_routes.py      # Authentication endpoints
│   │   ├── document_routes.py  # Document endpoints
│   │   └── chat_routes.py      # Chat endpoints
│   ├── schemas/                  # Pydantic request/response models
│   │   ├── auth.py             # Auth schemas
│   │   ├── document.py         # Document schemas
│   │   └── chat.py             # Chat schemas
│   ├── utils/                    # Utility functions
│   │   ├── config.py           # Configuration management
│   │   └── rag_service.py      # RAG integration
│   ├── tests/                    # Test files
│   │   └── test_phase6_security.py
│   ├── uploads/                  # Document storage
│   │   └── user_N/             # Per-user directories
│   ├── main.py                   # FastAPI app entry point
│   ├── requirements.txt          # Python dependencies
│   └── .venv/                    # Virtual environment (git-ignored)
│
├── PHASE6_FINAL_REPORT.md         # Phase 6 security audit report
├── PHASE6_TEST_PLAN.md            # Comprehensive test cases
└── PHASE6_IMPLEMENTATION_SUMMARY.md  # Phase 6 summary
```

---

## 🔨 Development

### Adding Features

1. **Frontend Component**:
   - Create component in `frontend/src/components/`
   - Use React hooks and Context API for state
   - Add styles with Tailwind CSS

2. **Backend Endpoint**:
   - Create route in `backend/routes/`
   - Define Pydantic schema in `backend/schemas/`
   - Add SQLAlchemy model if needed in `backend/models/`

3. **Database Schema**:
   - Add model to `backend/models/`
   - SQLAlchemy will auto-migrate on startup
   - Don't manually edit database

### Testing

Run tests:
```bash
cd backend
pytest tests/ -v
```

Manual testing:
- See `PHASE6_TEST_PLAN.md` for 100+ test cases

### Code Style

- **Frontend**: ESLint configured (see `eslint.config.js`)
- **Backend**: Black formatter (configure in IDE)
- Run `black .` in backend directory

---

## 🚀 Deployment

### Quick Start - Local Production

```bash
# Build frontend
cd frontend
npm run build

# Start backend (production)
cd ../backend
python -m uvicorn main:app --host 0.0.0.0 --port 8000

# Serve frontend (use web server to serve dist/)
# Example with Python: python -m http.server 3000 --directory dist/
```

### Docker Deployment (Optional)

Create `Dockerfile` for containerization and deployment

### Cloud Deployment

For platforms like Heroku, AWS, Google Cloud:
1. Set environment variables via platform dashboard
2. Deploy frontend to static hosting (Vercel, Netlify, CloudFlare)
3. Deploy backend to app platform (Railway, Render, AWS App Runner)
4. Configure custom domain and HTTPS

### Production Checklist

- [ ] Set `SECRET_KEY` to secure value
- [ ] Set `COOKIE_SECURE=true`
- [ ] Set `ENVIRONMENT=production`
- [ ] Enable HTTPS/TLS
- [ ] Configure `CORS_ORIGINS` for production domain
- [ ] Use PostgreSQL instead of SQLite
- [ ] Set up logging and monitoring
- [ ] Configure automated backups
- [ ] Test end-to-end workflow
- [ ] Document deployment procedure

---

## 📞 Support

### Documentation Files

- **Architecture**: This README
- **Security**: `PHASE6_FINAL_REPORT.md`
- **Testing**: `PHASE6_TEST_PLAN.md`
- **API**: Visit `http://localhost:8000/docs` (Swagger UI)

### Reporting Issues

When reporting issues, provide:
1. Error message (exact text)
2. Browser/console logs
3. Backend logs
4. Steps to reproduce
5. Environment variables (without secrets)

---

## 📄 License

[Specify your license here]

---

## ✅ Phase Status

- ✓ Phase 1: Authentication
- ✓ Phase 2: Knowledge Base
- ✓ Phase 3: RAG Integration
- ✓ Phase 4: Document Management
- ✓ Phase 5: Dashboard & Roles
- ✓ Phase 6: Security & Reliability
- ✓ Phase 7: Deployment Readiness (COMPLETE)

**Application is ready for production deployment.**

---

*Last Updated: 2024*  
*Version: 1.0.0*
