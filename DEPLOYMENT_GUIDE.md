# Production Deployment Guide
## Knowledge-Base AI Copilot

**Version**: 1.0.0  
**Status**: Ready for Production  
**Last Updated**: 2024

---

## 📋 Pre-Deployment Checklist

Before deploying to production, ensure all items are completed:

### 1. Security Configuration
- [ ] **Generate secure SECRET_KEY**
  ```bash
  python -c "import secrets; print(secrets.token_urlsafe(32))"
  ```
  Store this securely (password manager, secrets vault, etc.)

- [ ] **Enable HTTPS/TLS**
  - Obtain SSL certificate (Let's Encrypt recommended)
  - Configure reverse proxy (Nginx/Apache) to handle HTTPS

- [ ] **Set COOKIE_SECURE=true**
  - Only set to true with HTTPS enabled
  - Prevents cookies from being sent over HTTP

- [ ] **Configure CORS origins**
  - List only your production domain(s)
  - Remove localhost entries
  - Example: `CORS_ORIGINS=https://your-domain.com`

- [ ] **Rotate API credentials**
  - Update any API keys for third-party services
  - Ensure no development keys in production

### 2. Database Configuration
- [ ] **Choose database backend**
  - SQLite: Development only
  - PostgreSQL: Recommended for production

- [ ] **Setup PostgreSQL** (if using PostgreSQL)
  ```bash
  # Install PostgreSQL
  sudo apt-get install postgresql postgresql-contrib  # Ubuntu/Debian
  brew install postgresql                             # macOS
  
  # Create database and user
  createdb knowledge_base_ai
  createuser kb_user -P  # Set password when prompted
  
  # Update .env
  DATABASE_URL=postgresql://kb_user:password@localhost:5432/knowledge_base_ai
  ```

- [ ] **Configure PostgreSQL connection**
  - Install psycopg2 in backend:
    ```bash
    pip install psycopg2-binary
    ```

- [ ] **Test database connection**
  ```bash
  # In backend directory
  python -c "from database.db import engine; engine.connect(); print('Connected!')"
  ```

### 3. Application Configuration
- [ ] **Review all environment variables**
  - Use `.env.example` as reference
  - Set ENVIRONMENT=production
  - Set LOG_LEVEL=WARNING (reduce verbosity)

- [ ] **Configure file uploads**
  - Ensure UPLOAD_DIR points to persistent storage
  - For cloud deployment, use object storage (S3, GCS, etc.)
  - Set appropriate permissions (755 recommended)

- [ ] **Verify Ollama configuration**
  - OLLAMA_API_URL points to production Ollama instance
  - Models are downloaded and ready:
    ```bash
    ollama list
    ```
  - Consider running Ollama on separate instance

### 4. Infrastructure Setup
- [ ] **Reverse Proxy (Nginx recommended)**
  ```nginx
  server {
      listen 443 ssl http2;
      server_name your-domain.com;
      
      ssl_certificate /path/to/cert.pem;
      ssl_certificate_key /path/to/key.pem;
      
      # Frontend
      location / {
          root /path/to/frontend/dist;
          try_files $uri $uri/ /index.html;
      }
      
      # Backend API
      location /api/ {
          proxy_pass http://localhost:8000/;
          proxy_set_header Host $host;
          proxy_set_header X-Real-IP $remote_addr;
          proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
          proxy_set_header X-Forwarded-Proto $scheme;
      }
  }
  ```

- [ ] **Process Manager (PM2 recommended)**
  ```bash
  # Install PM2
  npm install -g pm2
  
  # Create ecosystem.config.js in backend directory
  module.exports = {
    apps: [{
      name: "knowledge-base-api",
      script: "python",
      args: "-m uvicorn main:app --host 0.0.0.0 --port 8000",
      cwd: "/path/to/backend",
      env: {
        "NODE_ENV": "production"
      }
    }]
  };
  
  # Start with PM2
  pm2 start ecosystem.config.js
  pm2 save
  ```

- [ ] **Logging & Monitoring**
  - Configure log aggregation (ELK, Datadog, etc.)
  - Set up alerts for errors and failures
  - Monitor database performance
  - Track API response times

- [ ] **Backup Strategy**
  ```bash
  # Automated database backup
  # For PostgreSQL:
  pg_dump -U kb_user knowledge_base_ai > backup.sql
  
  # For uploads:
  rsync -av ./uploads /backup/location
  ```

### 5. Performance Optimization
- [ ] **Frontend Build Optimization**
  ```bash
  cd frontend
  npm run build
  # Verify output in dist/ folder (should be <1MB for JS)
  ```

- [ ] **Backend Performance**
  - Use Uvicorn workers: `--workers 4`
  - Configure connection pooling
  - Set appropriate timeouts

- [ ] **Enable Caching**
  - Configure browser caching headers
  - Consider CDN for static assets
  - Cache API responses where appropriate

### 6. Testing in Production Environment
- [ ] **Pre-deployment testing**
  - Run all regression tests locally first
  - Test with production database
  - Test with production Ollama instance
  - Verify file uploads to production storage

- [ ] **Smoke tests after deployment**
  - Test user signup/login
  - Test document upload
  - Test chat functionality
  - Test RAG retrieval
  - Verify all API endpoints

- [ ] **Load testing** (optional)
  ```bash
  # Using Apache Bench
  ab -n 1000 -c 10 https://your-domain.com/api/health
  
  # Using wrk (better for HTTP/2)
  wrk -t4 -c100 -d30s https://your-domain.com/api/health
  ```

### 7. Documentation & Runbooks
- [ ] **Create deployment runbook**
  - Step-by-step deployment instructions
  - Rollback procedures
  - Emergency contacts

- [ ] **Update documentation**
  - Document production URLs
  - Document backup locations
  - Document emergency procedures

- [ ] **Team training**
  - Brief team on production procedures
  - Share emergency contacts
  - Document support procedures

---

## 🚀 Deployment Methods

### Method 1: Manual Deployment (VPS/Dedicated Server)

**Prerequisites**:
- SSH access to server
- Python 3.10+ and Node.js 18+ installed
- PostgreSQL (if using)
- Nginx or Apache installed

**Steps**:

```bash
# 1. Clone repository
git clone <repo-url> /var/www/knowledge-base-ai
cd /var/www/knowledge-base-ai

# 2. Setup backend
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# 3. Setup frontend
cd ../frontend
npm install
npm run build

# 4. Create .env file
cp ../.env.example ../.env
# Edit .env with production values
sudo nano ../.env

# 5. Setup Nginx (see configuration above)
sudo cp nginx.conf /etc/nginx/sites-available/knowledge-base-ai
sudo ln -s /etc/nginx/sites-available/knowledge-base-ai /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# 6. Start backend with PM2
cd ../backend
pm2 start "python -m uvicorn main:app --host 0.0.0.0 --port 8000" --name "kb-api"
pm2 save
pm2 startup

# 7. Verify deployment
curl https://your-domain.com/api/docs
```

### Method 2: Docker Deployment

**Prerequisites**:
- Docker and Docker Compose installed

**Create `Dockerfile` for backend**:
```dockerfile
FROM python:3.10

WORKDIR /app

COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY backend .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

**Create `docker-compose.yml`**:
```yaml
version: '3.8'

services:
  db:
    image: postgres:15
    environment:
      POSTGRES_USER: ${DB_USER}
      POSTGRES_PASSWORD: ${DB_PASSWORD}
      POSTGRES_DB: knowledge_base_ai
    volumes:
      - db_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  backend:
    build: ./backend
    environment:
      DATABASE_URL: postgresql://${DB_USER}:${DB_PASSWORD}@db:5432/knowledge_base_ai
      SECRET_KEY: ${SECRET_KEY}
      CORS_ORIGINS: ${CORS_ORIGINS}
      ENVIRONMENT: production
      COOKIE_SECURE: "true"
    depends_on:
      - db
    ports:
      - "8000:8000"
    volumes:
      - uploads:/app/uploads

  frontend:
    image: node:18 as builder
    working_dir: /app
    copy: ./frontend
    run: npm install && npm run build
    
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./frontend/dist:/usr/share/nginx/html
      - ./nginx.conf:/etc/nginx/nginx.conf
      - /path/to/ssl:/etc/nginx/ssl
    depends_on:
      - backend

volumes:
  db_data:
  uploads:
```

**Deploy**:
```bash
docker-compose up -d
docker-compose logs -f
```

### Method 3: Cloud Platform Deployment

#### Vercel (Frontend) + Railway (Backend + Database)

**Frontend (Vercel)**:
1. Push code to GitHub
2. Connect to Vercel
3. Set environment variables:
   - `VITE_API_BASE_URL=https://api.your-domain.com`
4. Deploy

**Backend (Railway)**:
1. Create Railway project
2. Add PostgreSQL service
3. Add Python service
4. Set environment variables
5. Configure custom domain
6. Deploy

#### Heroku (Alternative)

```bash
# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Add PostgreSQL
heroku addons:create heroku-postgresql:standard-0

# Set environment variables
heroku config:set SECRET_KEY=<secure-key>
heroku config:set ENVIRONMENT=production
heroku config:set COOKIE_SECURE=true

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

---

## 🔍 Post-Deployment Verification

### 1. Health Checks
```bash
# Backend health
curl https://your-domain.com/api/docs

# Frontend
curl https://your-domain.com/

# Database connection
# (should show in backend logs on startup)
```

### 2. Functional Testing
```bash
# Test signup
curl -X POST https://your-domain.com/api/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPassword123!",
    "fullname": "Test User",
    "role": "Employee",
    "confirm_password": "TestPassword123!"
  }'

# Test login
curl -X POST https://your-domain.com/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPassword123!"
  }'

# Test document upload
curl -F "file=@test.pdf" https://your-domain.com/api/documents/upload \
  -H "Authorization: Bearer <access_token>"
```

### 3. Monitoring
- Check application logs for errors
- Monitor CPU and memory usage
- Monitor database performance
- Verify backups are running
- Check SSL certificate expiration

---

## 🆘 Troubleshooting Production Issues

### Backend Issues

**"Connection refused" errors**
- Verify backend is running: `pm2 list`
- Check Nginx configuration
- Verify firewall rules
- Check logs: `pm2 logs`

**"Database connection failed"**
- Verify PostgreSQL is running
- Check DATABASE_URL in .env
- Verify network connectivity to database server
- Check database user permissions

**"Slow responses"**
- Check server CPU/memory usage
- Monitor database query performance
- Consider increasing Uvicorn workers
- Profile slow endpoints with logs

### Frontend Issues

**"Cannot connect to API"**
- Verify CORS_ORIGINS includes frontend domain
- Check HTTPS configuration
- Verify Nginx proxy configuration
- Check browser console for errors

**"Blank page"**
- Check browser console for JavaScript errors
- Verify frontend build completed successfully
- Check Nginx is serving static files correctly
- Verify VITE_API_BASE_URL is correct

### Database Issues

**"Database is locked"** (SQLite only)
- Use PostgreSQL for production
- Implement connection pooling
- Reduce concurrent connections

**"Out of disk space"**
- Monitor disk usage
- Archive old logs
- Clean up old uploads if needed
- Increase server storage

---

## 🔐 Security Hardening

### Additional Production Security

1. **Web Application Firewall (WAF)**
   - Use AWS WAF, Cloudflare, or similar
   - Protect against common attacks (SQL injection, XSS, etc.)

2. **Rate Limiting**
   ```python
   # Add to backend/main.py
   from slowapi import Limiter
   from slowapi.util import get_remote_address
   
   limiter = Limiter(key_func=get_remote_address)
   ```

3. **Intrusion Detection**
   - Monitor for suspicious access patterns
   - Log all authentication attempts
   - Alert on failed login spikes

4. **Secret Management**
   - Use HashiCorp Vault or AWS Secrets Manager
   - Rotate secrets regularly
   - Never commit secrets to repository

5. **Regular Security Audits**
   - Conduct penetration testing
   - Review access logs regularly
   - Update dependencies for security patches

---

## 📊 Monitoring & Alerts

### Key Metrics to Monitor

1. **Application Metrics**
   - Request rate
   - Response time (p50, p95, p99)
   - Error rate
   - Active users

2. **System Metrics**
   - CPU utilization
   - Memory usage
   - Disk I/O
   - Network bandwidth

3. **Database Metrics**
   - Query time
   - Connection pool usage
   - Slow queries
   - Transaction count

4. **Security Metrics**
   - Failed login attempts
   - Unauthorized access attempts
   - Suspicious API usage
   - Backup verification

### Alert Thresholds

Set up alerts for:
- Error rate > 5%
- Response time p95 > 1 second
- CPU usage > 80%
- Memory usage > 85%
- Disk usage > 90%
- Database connection errors
- SSL certificate expiring within 30 days

---

## 📋 Maintenance Schedule

### Daily
- Monitor logs for errors
- Check application availability
- Verify backups completed

### Weekly
- Review performance metrics
- Check disk usage
- Review security logs

### Monthly
- Update dependencies
- Rotate logs
- Performance analysis
- Backup verification

### Quarterly
- Security audit
- Database optimization
- Capacity planning
- Disaster recovery drill

### Annually
- Penetration testing
- Architecture review
- License renewals
- Long-term capacity planning

---

## 🔄 Rollback Procedure

If issues occur after deployment:

```bash
# 1. Stop current deployment
pm2 stop kb-api

# 2. Restore from backup
git checkout <previous-tag>
pip install -r requirements.txt

# 3. If database changes:
# Restore database backup
psql knowledge_base_ai < /backup/database.sql

# 4. Restart backend
pm2 start kb-api

# 5. Verify
curl https://your-domain.com/api/docs

# 6. Contact team
# Notify stakeholders of rollback
```

---

## 📞 Support & Escalation

### Support Contacts
- **Development Team**: dev-team@company.com
- **DevOps Team**: devops@company.com
- **On-Call**: [escalation procedure]

### Common Issues & Solutions

**Issue**: "Disk space full"
- **Solution**: Implement log rotation, archive old uploads

**Issue**: "Database performance degrading"
- **Solution**: Run ANALYZE/VACUUM, check slow queries

**Issue**: "API timeout errors increasing"
- **Solution**: Increase Uvicorn workers, scale horizontally

---

## 📝 Deployment Record

| Date | Version | Deployed By | Status | Notes |
|------|---------|------------|--------|-------|
| YYYY-MM-DD | 1.0.0 | [Name] | Success | Initial production deployment |

---

## ✨ Final Checklist

Before announcing production deployment:

- [ ] All pre-deployment checklist items completed
- [ ] Deployment method tested in staging
- [ ] Post-deployment verification passed
- [ ] Monitoring and alerts configured
- [ ] Runbooks documented
- [ ] Team trained on procedures
- [ ] Rollback procedure tested
- [ ] Backups verified working
- [ ] Security hardening complete
- [ ] Performance acceptable
- [ ] All team notified
- [ ] Stakeholders approved

---

**Status**: Production Deployment Ready ✅

For questions or issues, contact your DevOps team.
