# Quick Reference Guide
## Knowledge-Base AI Copilot - Phase 7 Complete

**For rapid onboarding of new developers**

---

## ⚡ Quick Start (5 minutes)

```bash
# 1. Clone and enter directory
git clone <repository>
cd Knowledge-Base-AI-Copilot

# 2. Setup environment
cp .env.example .env
# Edit .env with your configuration (optional for development)

# 3. Setup everything
bash setup.sh          # macOS/Linux
setup.bat              # Windows

# 4. Start application
bash start.sh          # All services together
# OR start separately:
bash start-backend.sh  # Terminal 2
bash start-frontend.sh # Terminal 3

# 5. Open browser
http://localhost:5173
```

---

## 📖 Essential Files

| File | Purpose |
|------|---------|
| **README.md** | Complete documentation (start here) |
| **.env.example** | Configuration template |
| **.env** | Your local configuration (don't commit) |
| **setup.sh/.bat** | One-command setup |
| **start.sh/.bat** | Startup script |

---

## 🔧 Configuration

### .env Variables (Most Important)

```env
# API endpoint (change for production)
VITE_API_BASE_URL=http://localhost:8000

# Security (CHANGE for production)
SECRET_KEY=your-secure-key-here
COOKIE_SECURE=false

# Database (SQLite for dev, PostgreSQL for prod)
DATABASE_URL=sqlite:///./sql_app.db

# Ollama (AI/RAG)
OLLAMA_API_URL=http://localhost:11434
OLLAMA_CHAT_MODEL=llama3.2:3b
```

[See .env.example for all variables]

---

## 🚀 Common Commands

### Development
```bash
# Setup (one-time)
bash setup.sh

# Start all services
bash start.sh

# Start individually
bash start-backend.sh      # Terminal 2
bash start-frontend.sh     # Terminal 3

# View API docs
http://localhost:8000/docs

# View frontend
http://localhost:5173
```

### Testing
```bash
cd backend
pytest tests/ -v
```

### Production Build
```bash
cd frontend
npm run build
# Output: frontend/dist/
```

---

## 📁 Project Structure

```
├── .env                    # Your configuration (git-ignored)
├── .env.example           # Config template
├── README.md              # Full documentation
├── setup.sh               # Setup script
├── start.sh               # Startup script
│
├── backend/               # FastAPI application
│   ├── main.py           # Entry point
│   ├── requirements.txt   # Dependencies
│   └── [routes, models, etc.]
│
└── frontend/             # React application
    ├── src/             # Source code
    ├── package.json     # Dependencies
    └── vite.config.js   # Vite config
```

---

## 🔑 Key Concepts

### Roles
- **Admin**: Full access, manage all users
- **Employee**: Create chats, upload documents
- **Viewer**: Read-only access

### Authentication
- Email/password signup and login
- JWT access tokens (15 min)
- Refresh tokens in HttpOnly cookies (7 days)
- Auto-refresh on 401 response

### Documents
- Supported: PDF, DOCX, TXT, Markdown
- Max size: 20MB
- Auto-processed with chunking and embedding

### Chat
- Toggle RAG on/off
- RAG uses documents for context
- View sources when RAG enabled

---

## 🆘 Troubleshooting

### "Cannot connect to backend"
- Ensure backend running: `bash start-backend.sh`
- Check `VITE_API_BASE_URL` in .env
- Verify http://localhost:8000/docs is accessible

### "Blank page"
- Check browser console (F12)
- Verify .env file exists with `VITE_API_BASE_URL`
- Try: `cd frontend && npm install`

### "Module not found" (Python)
- Activate venv: `source backend/venv/bin/activate` (or `. backend/venv/Scripts/activate` on Windows)
- Install: `pip install -r backend/requirements.txt`

### "Port already in use"
- Change PORT in .env or use different port:
  ```bash
  python -m uvicorn main:app --port 8001
  ```

### "Ollama not responding"
- Ensure Ollama running: `ollama serve`
- Check `OLLAMA_API_URL` in .env
- Verify models: `ollama list`

[See README.md Troubleshooting section for more]

---

## 📚 Documentation

| Document | For |
|----------|-----|
| **README.md** | Everything (930+ lines) |
| **PHASE7_IMPLEMENTATION_SUMMARY.md** | Phase 7 overview |
| **DEPLOYMENT_GUIDE.md** | Production deployment |
| **PHASE6_FINAL_REPORT.md** | Security overview |
| **PHASE6_TEST_PLAN.md** | Test cases (100+) |

---

## 🔐 Security Checklist

- [ ] Don't commit `.env` file
- [ ] Generate secure `SECRET_KEY` for production
- [ ] Set `COOKIE_SECURE=true` for production
- [ ] Use HTTPS/TLS in production
- [ ] Use PostgreSQL for production (not SQLite)
- [ ] Don't expose `.env.example` with real secrets

---

## 🚀 Deployment

### Local Development
1. `bash setup.sh`
2. `bash start.sh`

### Staging/Production
1. Set `.env` with production values
2. Build: `npm run build` (frontend)
3. Run: `python -m uvicorn main:app --host 0.0.0.0 --port 8000` (backend)
4. Serve `frontend/dist/` as static files

[See DEPLOYMENT_GUIDE.md for details]

---

## 📞 Getting Help

1. **Check README.md** - Has most answers (930 lines!)
2. **Check .env.example** - All configuration options explained
3. **Check Troubleshooting** - 20+ common issues
4. **Review PHASE6_FINAL_REPORT.md** - Security/architecture
5. **Contact development team** - For specific issues

---

## 🎯 Key URLs

| URL | Purpose |
|-----|---------|
| http://localhost:5173 | Frontend (dev) |
| http://localhost:8000 | Backend API |
| http://localhost:8000/docs | API documentation (Swagger) |
| http://localhost:11434 | Ollama (if running locally) |

---

## ✅ Success Criteria

You're good to go when:
- [ ] `bash setup.sh` completes without errors
- [ ] `bash start.sh` starts all services
- [ ] http://localhost:5173 loads without errors
- [ ] Can signup/login
- [ ] Can upload a document
- [ ] Can chat with/without RAG

---

## 🎓 Learning Path

1. **Start**: Read README.md sections in order
2. **Setup**: Follow quick start above
3. **Explore**: Check out main.py (backend) and App.jsx (frontend)
4. **Develop**: Add features following examples in codebase
5. **Deploy**: Follow DEPLOYMENT_GUIDE.md

---

## 📊 Project Status

- ✅ Phase 1: Authentication
- ✅ Phase 2: Knowledge Base
- ✅ Phase 3: RAG Integration
- ✅ Phase 4: Document Management
- ✅ Phase 5: Dashboard & Roles
- ✅ Phase 6: Security & Reliability
- ✅ Phase 7: Deployment Readiness

**Ready for production deployment!**

---

**Last Updated**: 2024  
**Version**: 1.0.0  
**Status**: Production Ready
