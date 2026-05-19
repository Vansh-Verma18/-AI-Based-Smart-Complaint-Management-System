# 🚀 START TESTING NOW - Quick Start

## ✅ Your Backend is Running
- URL: http://localhost:4000
- Status: ✅ Connected to MongoDB

---

## 📋 3 Files to Guide You

### 1. **THUNDER_CLIENT_GUIDE.md** 
   - Complete step-by-step instructions
   - All 11 API tests explained
   - Copy-paste ready JSON examples

### 2. **QUICK_API_REFERENCE.md**
   - Quick reference card
   - All endpoints at a glance
   - Print and keep handy

### 3. **THUNDER_CLIENT_SCREENSHOTS_GUIDE.md**
   - What to capture in screenshots
   - How to organize them
   - Submission checklist

---

## 🎯 Quick Start (5 Minutes)

### Step 1: Install Thunder Client (1 min)
1. Open VS Code
2. Extensions (Ctrl + Shift + X)
3. Search "Thunder Client"
4. Install

### Step 2: First Test (2 min)
1. Click Thunder Client icon (⚡)
2. Click "New Request"
3. Select **POST**
4. URL: `http://localhost:4000/api/auth/register`
5. Body → JSON:
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```
6. Click **Send**
7. ✅ You should see 201 response with token!

### Step 3: Continue Testing (2 min)
Follow **THUNDER_CLIENT_GUIDE.md** for remaining tests

---

## 📸 Screenshot Checklist

Take screenshots of these 10 tests:

1. ✅ Register User (POST)
2. ✅ Login User (POST) - Save token!
3. ✅ Add Complaint (POST) - Save _id!
4. ✅ Get All Complaints (GET)
5. ✅ Get Single Complaint (GET)
6. ✅ Update Status (PUT) - Use token!
7. ✅ Delete Complaint (DELETE) - Use token!
8. ✅ Search by Location (GET)
9. ✅ AI Analysis (POST)
10. ✅ Filter by Category (GET)

---

## 🔑 Important Values to Save

### After Login (Test 2):
```
Token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```
**Use this for:** Update Status, Delete Complaint

### After Add Complaint (Test 3):
```
_id: 674abc123def456...
```
**Use this for:** Get Single, Update, Delete

---

## ⚡ Thunder Client Basics

### Create Request:
1. Click "New Request"
2. Select method (GET/POST/PUT/DELETE)
3. Enter URL
4. Add Body (if needed)
5. Add Headers (if needed)
6. Click Send

### Add Authorization Header:
1. Click "Headers" tab
2. Key: `Authorization`
3. Value: `Bearer YOUR_TOKEN_HERE`

### Add JSON Body:
1. Click "Body" tab
2. Select "JSON"
3. Paste JSON
4. Click Send

---

## 🎓 For Your ESE Submission

### What You Need:

1. **Screenshots** of all 10+ API tests
2. **Show different HTTP methods** (GET, POST, PUT, DELETE)
3. **Show Authorization header** for protected routes
4. **Show success responses** (200, 201)
5. **Show error handling** (401 Unauthorized)

### Organize Like This:

```
API_Testing_Screenshots/
├── 01_Register_User.png
├── 02_Login_User_With_Token.png
├── 03_Add_Complaint.png
├── 04_Get_All_Complaints.png
├── 05_Get_Single_Complaint.png
├── 06_Update_Status_With_Auth.png
├── 07_Delete_Complaint_With_Auth.png
├── 08_Search_By_Location.png
├── 09_AI_Analysis.png
├── 10_Filter_By_Category.png
└── 11_Unauthorized_Error.png
```

---

## 🔥 Test Sequence (Copy-Paste Ready)

### Test 1: Register
```
POST http://localhost:4000/api/auth/register
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

### Test 2: Login
```
POST http://localhost:4000/api/auth/login
{
  "email": "test@example.com",
  "password": "password123"
}
→ Copy the token!
```

### Test 3: Add Complaint
```
POST http://localhost:4000/api/complaints
{
  "name": "Rahul Kumar",
  "email": "rahul@gmail.com",
  "title": "Water Leakage Issue",
  "description": "Water pipeline damaged",
  "category": "Water Supply",
  "location": "Ghaziabad"
}
→ Copy the _id!
```

### Test 4: Get All
```
GET http://localhost:4000/api/complaints
```

### Test 5: Update (Use Token!)
```
PUT http://localhost:4000/api/complaints/{paste_id_here}
Headers: Authorization: Bearer {paste_token_here}
Body:
{
  "status": "In Progress"
}
```

### Test 6: AI Analysis
```
POST http://localhost:4000/api/ai/analyze
{
  "title": "Electricity Outage",
  "description": "Critical power failure",
  "category": "Electricity"
}
```

### Test 7: Search
```
GET http://localhost:4000/api/complaints/search?location=Ghaziabad
```

### Test 8: Delete (Use Token!)
```
DELETE http://localhost:4000/api/complaints/{paste_id_here}
Headers: Authorization: Bearer {paste_token_here}
```

---

## ✅ Success Indicators

### You're doing it right if:
- ✅ Register returns 201 with token
- ✅ Login returns 200 with token
- ✅ Add complaint returns 201 with _id
- ✅ Get all returns 200 with array
- ✅ Update with token returns 200
- ✅ Update without token returns 401
- ✅ AI analysis returns priority and department

---

## 🆘 Need Help?

### Common Issues:

**Issue:** Connection refused
**Fix:** Make sure backend is running on port 4000

**Issue:** 401 Unauthorized
**Fix:** Add Authorization header with Bearer token

**Issue:** 400 Bad Request
**Fix:** Check JSON format, ensure all required fields

**Issue:** 404 Not Found
**Fix:** Check URL, verify the ID exists

---

## 🎯 Your Goal

Complete all 10+ tests and take clear screenshots showing:
- Request details (method, URL, body, headers)
- Response details (status code, response body)
- Both success and error cases

---

## ⏱️ Time Estimate

- Install Thunder Client: 1 minute
- Complete all tests: 15-20 minutes
- Take screenshots: 10 minutes
- Organize files: 5 minutes
- **Total: ~30 minutes**

---

## 🚀 Ready? Let's Go!

1. Open **THUNDER_CLIENT_GUIDE.md**
2. Follow Test 1
3. Take screenshot
4. Move to Test 2
5. Repeat until done

**You've got this! Start now! 💪**

---

**All files are ready. Backend is running. Thunder Client guide is complete. START TESTING! 🎉**
