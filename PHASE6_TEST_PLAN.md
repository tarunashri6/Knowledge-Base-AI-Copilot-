# PHASE 6 END-TO-END TEST PLAN

## Manual Testing Checklist

### Section 1: Authentication Security Tests (STEP 2)

#### Test A1: Valid Signup
- [ ] Navigate to Signup page
- [ ] Enter: Full Name="John Test", Email="johntest@example.com", Password="TestPass123!", Confirm="TestPass123!", Role="Employee"
- [ ] Click Signup
- **Expected**: User created successfully, redirects to login
- **Verify**: No password hash visible in response

#### Test A2: Weak Password Rejection
- [ ] Navigate to Signup page
- [ ] Attempt password "weakpass" (no uppercase, no number, no special char)
- [ ] Click Signup
- **Expected**: Error message about password requirements
- **Frontend**: "Use 8+ characters with uppercase, lowercase, number, and special character"

#### Test A3: Password Mismatch
- [ ] Navigate to Signup page
- [ ] Enter mismatched passwords
- [ ] Click Signup
- **Expected**: Frontend validation error before submission

#### Test A4: Duplicate Email Prevention
- [ ] Signup with email "duplicate@test.com"
- [ ] Signup again with same email
- **Expected**: 400 error "Email address already registered"

#### Test A5: Valid Login
- [ ] Signup with valid credentials
- [ ] Go to Login page
- [ ] Enter correct email and password
- [ ] Click Login
- **Expected**: Redirects to appropriate dashboard (Admin/Employee/Viewer)
- **Verify**: Access token received and stored

#### Test A6: Invalid Login
- [ ] Go to Login page
- [ ] Enter wrong password for valid email
- [ ] Click Login
- **Expected**: 401 error "Invalid email or password"

#### Test A7: Empty Email Trimming
- [ ] Signup with email "  TEST@EXAMPLE.COM  " (uppercase and spaces)
- [ ] Login with email "test@example.com" (lowercase, no spaces)
- **Expected**: Login succeeds (email normalized)

#### Test A8: Logout and Token Invalidation
- [ ] Login successfully
- [ ] Click Logout
- [ ] Refresh page
- **Expected**: Redirects to login page, session cleared

#### Test A9: Refresh Token on 401
- [ ] Login to get access token
- [ ] Let access token expire (or manually set short expiry in browser dev tools)
- [ ] Make a request (e.g., open chat)
- **Expected**: Silent refresh occurs, request succeeds without user noticing

---

### Section 2: Authorization Tests (STEP 3)

#### Test B1: Viewer Cannot Chat
- [ ] Signup with Role="Viewer"
- [ ] Navigate to Chat page
- [ ] Try to send message "Hello"
- **Expected**: 403 error "Viewer role has read-only permissions"

#### Test B2: Viewer Cannot Upload Documents
- [ ] Signup with Role="Viewer"
- [ ] Navigate to Knowledge Base
- [ ] Try to upload a test file
- **Expected**: 403 error "Viewer role is read-only and cannot upload documents"

#### Test B3: Viewer Cannot Delete Documents
- [ ] Signup with Role="Admin", upload a document
- [ ] Signup with Role="Viewer"
- [ ] Try to delete the admin's document
- **Expected**: 403 error "Viewer role cannot delete documents"

#### Test B4: Employee Cannot Access Admin Data
- [ ] Create Admin user, upload document
- [ ] Create Employee user, login
- [ ] Try to access Admin's document via API (GET /documents)
- **Expected**: Employee only sees own documents

#### Test B5: Admin Can See All Documents
- [ ] Create Employee user, upload document
- [ ] Signup as Admin
- [ ] Go to Knowledge Base
- **Expected**: Admin sees all users' documents

#### Test B6: Unauthorized Access Returns 401
- [ ] Call protected endpoint without token (e.g., GET /me)
- **Expected**: 401 error with "Could not validate credentials"

#### Test B7: Admin Can View All Conversations
- [ ] Create multiple users, each send chat messages
- [ ] Login as Admin
- [ ] Go to Dashboard/History
- **Expected**: Admin sees all conversations from all users

---

### Section 3: Input Validation Tests (STEP 5)

#### Test C1: Empty Chat Message
- [ ] Login as Employee
- [ ] Go to Chat
- [ ] Send empty message ""
- **Expected**: Frontend validation prevents send, or 422 error from backend

#### Test C2: Whitespace-Only Message
- [ ] Send message "   " (spaces only)
- **Expected**: Message rejected

#### Test C3: Very Long Message
- [ ] Send message with 5000 characters (exceeds 4000 limit)
- **Expected**: 422 error from backend

#### Test C4: Empty/Whitespace Fullname in Signup
- [ ] Try signup with fullname="   "
- **Expected**: 422 error "Full name cannot be empty"

#### Test C5: Message Trimming
- [ ] Send message "  Hello World  "
- **Expected**: Message stored as "Hello World" (trimmed)

#### Test C6: Email Case Normalization
- [ ] Signup with email "Test@EXAMPLE.COM"
- [ ] Login with "test@example.com"
- **Expected**: Login succeeds (case-insensitive)

---

### Section 4: File Upload Security Tests (STEP 4)

#### Test D1: Valid PDF Upload
- [ ] Login as Employee
- [ ] Upload valid PDF file
- **Expected**: Success message, document appears in list

#### Test D2: Valid DOCX Upload
- [ ] Upload valid DOCX file
- **Expected**: Success message

#### Test D3: Valid TXT Upload
- [ ] Upload valid TXT file
- **Expected**: Success message

#### Test D4: Valid Markdown Upload
- [ ] Upload valid .md file
- **Expected**: Success message

#### Test D5: Invalid File Type (.exe)
- [ ] Try to upload .exe file
- **Expected**: 400 error "Unsupported file type"

#### Test D6: Invalid MIME Type
- [ ] Upload file with .pdf extension but binary content
- **Expected**: May succeed if MIME type is handled, or fail depending on validation

#### Test D7: Empty File
- [ ] Upload 0-byte file
- **Expected**: 400 error "Uploaded file is empty"

#### Test D8: Oversized File (>20MB)
- [ ] Try to upload file larger than 20MB
- **Expected**: 413 error "File exceeds 20MB limit"

#### Test D9: Duplicate Filename
- [ ] Upload "document.pdf"
- [ ] Try to upload "document.pdf" again
- **Expected**: 409 error "A file with this name already exists"

#### Test D10: Path Traversal Protection
- [ ] Try to upload file named "../../../etc/passwd.txt" or similar
- **Expected**: 400 error "Invalid file name"

#### Test D11: Document Ownership
- [ ] Employee A uploads document
- [ ] Employee B tries to delete Employee A's document via API
- **Expected**: 403 error "Access denied"

---

### Section 5: API Error Handling Tests (STEP 6)

#### Test E1: 400 Bad Request
- [ ] Send invalid JSON in request body
- **Expected**: 400 error with validation details

#### Test E2: 401 Unauthorized
- [ ] Call protected endpoint without token
- **Expected**: 401 with "Could not validate credentials"

#### Test E3: 403 Forbidden
- [ ] Viewer tries to chat
- **Expected**: 403 with appropriate message

#### Test E4: 404 Not Found
- [ ] Try to get non-existent document (GET /documents/99999)
- **Expected**: 404 "Document not found"

#### Test E5: 409 Conflict
- [ ] Upload duplicate filename
- **Expected**: 409 "A file with this name already exists"

#### Test E6: 413 Payload Too Large
- [ ] Upload file > 20MB
- **Expected**: 413 "File exceeds 20MB limit"

#### Test E7: No Password in Error Response
- [ ] Send incorrect login password
- **Expected**: 401 error, but no password hash/plaintext in response

---

### Section 6: Frontend Error Handling Tests (STEP 7)

#### Test F1: Error Boundary Catches Crashes
- [ ] Trigger an unhandled error (if possible through dev tools)
- **Expected**: Error Boundary displays error page, not blank/broken UI

#### Test F2: API Error Display
- [ ] Set wrong backend URL in axios config
- [ ] Try to login
- **Expected**: User-friendly error message displayed

#### Test F3: Chat Error Display
- [ ] With incorrect backend URL, try to send chat
- **Expected**: "Unable to connect to the AI service" message displayed

#### Test F4: Upload Error Display
- [ ] Try to upload invalid file type
- **Expected**: "Unsupported file type" message displayed in Knowledge Base

#### Test F5: Auth Error Handling
- [ ] Logout
- [ ] Try to access /chat page
- **Expected**: Redirects to login, not shows 401 error

---

### Section 7: Loading State & Duplicate Prevention Tests (STEP 8)

#### Test G1: Chat Send Button Disabled During Loading
- [ ] Send a chat message
- [ ] Quickly try to send another before response
- **Expected**: Send button disabled during loading

#### Test G2: Upload Button Disabled During Upload
- [ ] Start file upload
- [ ] Try to click upload again before completion
- **Expected**: Upload button disabled during operation

#### Test G3: Delete Button Disabled During Delete
- [ ] Click delete on document
- [ ] Try to click delete again before confirmation
- **Expected**: Button or action disabled during operation

#### Test G4: No Duplicate Requests on Rapid Clicks
- [ ] Open Network tab in Dev Tools
- [ ] Click send multiple times rapidly
- **Expected**: Only one request sent for first click

---

### Section 8: CORS & API Configuration Tests (STEP 9)

#### Test H1: Allowed Origins
- [ ] Frontend on localhost:5173 can communicate with API
- **Expected**: Requests succeed, no CORS errors

#### Test H2: Restricted Methods
- [ ] Try PUT request to backend (not allowed)
- **Expected**: CORS error or 405 Method Not Allowed

#### Test H3: Credentials Allowed
- [ ] Login and check that cookies are sent with requests
- **Expected**: Cookie appears in Network tab

---

### Section 9: End-to-End User Journey Test (STEP 20)

#### Complete E2E Flow:
1. [ ] Start application fresh
2. [ ] Navigate to Signup
3. [ ] Create account: Full Name="E2E Test User", Email="e2e@test.com", Password="E2EPass123!", Role="Employee"
4. [ ] Verify redirected to Login
5. [ ] Login with credentials
6. [ ] Verify redirected to Employee Dashboard
7. [ ] Navigate to Chat
8. [ ] Send message "Hello AI"
9. [ ] Verify response received
10. [ ] Toggle RAG OFF
11. [ ] Send another message
12. [ ] Navigate to Knowledge Base
13. [ ] Upload test PDF file (test_md.md or similar)
14. [ ] Wait for document processing
15. [ ] Verify document appears in list
16. [ ] Navigate back to Chat
17. [ ] Toggle RAG ON
18. [ ] Ask question answerable from uploaded document
19. [ ] Verify response includes sources
20. [ ] Navigate to Dashboard
21. [ ] Verify statistics displayed
22. [ ] Navigate to History
23. [ ] Verify conversations listed
24. [ ] Click on conversation to view details
25. [ ] Go back to Knowledge Base
26. [ ] Search/filter documents
27. [ ] Delete uploaded test document
28. [ ] Confirm deletion
29. [ ] Logout
30. [ ] Verify session cleared and redirected to login
31. [ ] Try to access /chat without login
32. [ ] Verify redirected to login

---

### Section 10: Security Tests (STEP 21)

#### Test J1: SQL Injection Attempt
- [ ] Try email: "' OR '1'='1"
- **Expected**: Treated as literal email, fails validation

#### Test J2: XSS in Chat
- [ ] Send message: "<script>alert('xss')</script>"
- **Expected**: Rendered as text, not executed

#### Test J3: Invalid Token
- [ ] Manually modify access token in storage
- [ ] Make request
- **Expected**: 401 error, auto-redirect to login

#### Test J4: Expired Token
- [ ] Wait for access token to expire
- [ ] Try to use app
- **Expected**: Silent refresh or manual redirect to login

#### Test J5: Cross-User Document Access
- [ ] As Employee A, get API token
- [ ] As Employee B, upload document
- [ ] As Employee A, try to access Employee B's document via document_id
- **Expected**: 403 "Access denied"

#### Test J6: Admin Escalation Attempt
- [ ] Login as Employee
- [ ] Modify JWT payload to claim Admin role
- [ ] Try to access admin endpoints
- **Expected**: 403 error (backend validates role independently)

---

### Regression Tests (STEP 23)

#### Phase 1 Regression:
- [ ] Signup flow works
- [ ] Login flow works
- [ ] Token refresh works
- [ ] Logout works
- [ ] Chat works
- [ ] Multiple messages in conversation
- [ ] New chat starts new conversation

#### Phase 2 Regression:
- [ ] PDF upload works
- [ ] DOCX upload works
- [ ] TXT upload works
- [ ] Markdown upload works
- [ ] Document list displays
- [ ] Document status shows

#### Phase 3 Regression:
- [ ] RAG ON works
- [ ] RAG OFF works
- [ ] Document-based questions work
- [ ] Sources/citations displayed

#### Phase 4 Regression:
- [ ] Document search works
- [ ] Document filtering works
- [ ] Document sorting works
- [ ] Document details view works
- [ ] Document delete works

#### Phase 5 Regression:
- [ ] Admin dashboard loads
- [ ] Employee dashboard loads
- [ ] Viewer dashboard loads
- [ ] Role-based visibility correct

---

## Summary

Total Test Cases: 100+
Categories: Authentication (9), Authorization (7), Input Validation (6), File Upload (11), Error Handling (7), Frontend (5), Loading States (4), CORS (3), E2E (32), Security (6), Regression (20)

All tests should PASS with Phase 6 hardening in place.
