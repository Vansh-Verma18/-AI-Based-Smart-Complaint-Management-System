# Thunder Client Testing Guide
## Complete API Testing Steps

---

## 📋 Prerequisites

1. **Install Thunder Client Extension in VS Code**
   - Open VS Code
   - Go to Extensions (Ctrl + Shift + X)
   - Search for "Thunder Client"
   - Click Install

2. **Make sure your backend is running**
   - Backend URL: http://localhost:4000

---

## 🚀 Step-by-Step Testing Guide

### Step 1: Open Thunder Client

1. Click on the Thunder Client icon in VS Code sidebar (⚡ icon)
2. You'll see "Collections" and "Env" tabs
3. Click on "New Request"

---

## 🔐 Test 1: Register User

### Purpose: Create a new user account

**Method:** POST  
**URL:** `http://localhost:4000/api/auth/register`

**Steps:**
1. Click "New Request"
2. Select **POST** method
3. Enter URL: `http://localhost:4000/api/auth/register`
4. Click on **Body** tab
5. Select **JSON** format
6. Paste this JSON:

```json
{
  "name": "Test User",
  "email": "testuser@example.com",
  "password": "password123"
}
```

7. Click **Send** button

**Expected Response (Status: 201):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Test User",
    "email": "testuser@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**✅ Success Indicator:** Status 201, you get a token

**📸 Screenshot:** Save this for your submission

---

## 🔑 Test 2: Login User

### Purpose: Login and get authentication token

**Method:** POST  
**URL:** `http://localhost:4000/api/auth/login`

**Steps:**
1. Create new request
2. Select **POST** method
3. Enter URL: `http://localhost:4000/api/auth/login`
4. Click on **Body** tab
5. Select **JSON** format
6. Paste this JSON:

```json
{
  "email": "testuser@example.com",
  "password": "password123"
}
```

7. Click **Send**

**Expected Response (Status: 200):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Test User",
    "email": "testuser@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**⚠️ IMPORTANT:** Copy the **token** value - you'll need it for protected routes!

**📸 Screenshot:** Save this for your submission

---

## 📝 Test 3: Add Complaint

### Purpose: Create a new complaint

**Method:** POST  
**URL:** `http://localhost:4000/api/complaints`

**Steps:**
1. Create new request
2. Select **POST** method
3. Enter URL: `http://localhost:4000/api/complaints`
4. Click on **Body** tab
5. Select **JSON** format
6. Paste this JSON:

```json
{
  "name": "Rahul Kumar",
  "email": "rahul@gmail.com",
  "title": "Water Leakage Issue",
  "description": "Water pipeline damaged near market area causing flooding",
  "category": "Water Supply",
  "location": "Ghaziabad"
}
```

7. Click **Send**

**Expected Response (Status: 201):**
```json
{
  "success": true,
  "message": "Complaint stored successfully",
  "data": {
    "_id": "...",
    "name": "Rahul Kumar",
    "email": "rahul@gmail.com",
    "title": "Water Leakage Issue",
    "description": "Water pipeline damaged near market area causing flooding",
    "category": "Water Supply",
    "location": "Ghaziabad",
    "status": "Pending",
    "priority": "Medium",
    "createdAt": "2025-05-19T...",
    "updatedAt": "2025-05-19T..."
  }
}
```

**⚠️ IMPORTANT:** Copy the **_id** value - you'll need it for update/delete operations!

**📸 Screenshot:** Save this for your submission

---

## 📋 Test 4: Get All Complaints

### Purpose: Retrieve all complaints

**Method:** GET  
**URL:** `http://localhost:4000/api/complaints`

**Steps:**
1. Create new request
2. Select **GET** method
3. Enter URL: `http://localhost:4000/api/complaints`
4. Click **Send** (no body needed for GET)

**Expected Response (Status: 200):**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "...",
      "name": "Rahul Kumar",
      "email": "rahul@gmail.com",
      "title": "Water Leakage Issue",
      "description": "Water pipeline damaged near market area causing flooding",
      "category": "Water Supply",
      "location": "Ghaziabad",
      "status": "Pending",
      "priority": "Medium",
      "createdAt": "2025-05-19T...",
      "updatedAt": "2025-05-19T..."
    }
  ]
}
```

**📸 Screenshot:** Save this for your submission

---

## 🔍 Test 5: Get Single Complaint

### Purpose: Get details of one complaint

**Method:** GET  
**URL:** `http://localhost:4000/api/complaints/{complaint_id}`

**Steps:**
1. Create new request
2. Select **GET** method
3. Enter URL: `http://localhost:4000/api/complaints/` + **paste the _id from Test 3**
   - Example: `http://localhost:4000/api/complaints/6748a1b2c3d4e5f6g7h8i9j0`
4. Click **Send**

**Expected Response (Status: 200):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Rahul Kumar",
    "email": "rahul@gmail.com",
    "title": "Water Leakage Issue",
    ...
  }
}
```

**📸 Screenshot:** Save this for your submission

---

## 🔄 Test 6: Update Complaint Status (Protected Route)

### Purpose: Update complaint status - requires authentication

**Method:** PUT  
**URL:** `http://localhost:4000/api/complaints/{complaint_id}`

**Steps:**
1. Create new request
2. Select **PUT** method
3. Enter URL: `http://localhost:4000/api/complaints/` + **paste the _id**
4. Click on **Headers** tab
5. Add header:
   - **Key:** `Authorization`
   - **Value:** `Bearer ` + **paste your token from Test 2**
   - Example: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
6. Click on **Body** tab
7. Select **JSON** format
8. Paste this JSON:

```json
{
  "status": "In Progress"
}
```

9. Click **Send**

**Expected Response (Status: 200):**
```json
{
  "success": true,
  "message": "Updated status shown",
  "data": {
    "_id": "...",
    "status": "In Progress",
    "updatedAt": "2025-05-19T..."
  }
}
```

**⚠️ Without Token:** You'll get 401 Unauthorized error

**📸 Screenshot:** Save this for your submission

---

## 🔍 Test 7: Search Complaints by Location

### Purpose: Search complaints by location

**Method:** GET  
**URL:** `http://localhost:4000/api/complaints/search?location=Ghaziabad`

**Steps:**
1. Create new request
2. Select **GET** method
3. Enter URL: `http://localhost:4000/api/complaints/search?location=Ghaziabad`
4. Click **Send**

**Expected Response (Status: 200):**
```json
{
  "success": true,
  "count": 1,
  "message": "Matching complaints displayed",
  "data": [
    {
      "_id": "...",
      "location": "Ghaziabad",
      ...
    }
  ]
}
```

**📸 Screenshot:** Save this for your submission

---

## 🤖 Test 8: AI Complaint Analysis

### Purpose: Test AI analysis feature

**Method:** POST  
**URL:** `http://localhost:4000/api/ai/analyze`

**Steps:**
1. Create new request
2. Select **POST** method
3. Enter URL: `http://localhost:4000/api/ai/analyze`
4. Click on **Body** tab
5. Select **JSON** format
6. Paste this JSON:

```json
{
  "title": "Electricity Outage",
  "description": "Critical power failure affecting entire area for 8 hours daily",
  "category": "Electricity"
}
```

7. Click **Send**

**Expected Response (Status: 200):**
```json
{
  "success": true,
  "message": "AI analysis completed",
  "data": {
    "priority": "High",
    "department": "Electricity Department",
    "summary": "Critical power failure requiring immediate attention",
    "autoResponse": "Dear Electricity complaint registrant, Thank you for bringing this matter to our attention..."
  }
}
```

**📸 Screenshot:** Save this for your submission

---

## 🗑️ Test 9: Delete Complaint (Protected Route)

### Purpose: Delete a complaint - requires authentication

**Method:** DELETE  
**URL:** `http://localhost:4000/api/complaints/{complaint_id}`

**Steps:**
1. Create new request
2. Select **DELETE** method
3. Enter URL: `http://localhost:4000/api/complaints/` + **paste the _id**
4. Click on **Headers** tab
5. Add header:
   - **Key:** `Authorization`
   - **Value:** `Bearer ` + **paste your token**
6. Click **Send** (no body needed)

**Expected Response (Status: 200):**
```json
{
  "success": true,
  "message": "Complaint removed",
  "data": {}
}
```

**📸 Screenshot:** Save this for your submission

---

## 📊 Test 10: Filter Complaints by Category

### Purpose: Get complaints by category

**Method:** GET  
**URL:** `http://localhost:4000/api/complaints?category=Water Supply`

**Steps:**
1. Create new request
2. Select **GET** method
3. Enter URL: `http://localhost:4000/api/complaints?category=Water Supply`
4. Click **Send**

**Expected Response (Status: 200):**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "category": "Water Supply",
      ...
    }
  ]
}
```

---

## 📊 Test 11: Filter by Status

### Purpose: Get complaints by status

**Method:** GET  
**URL:** `http://localhost:4000/api/complaints?status=Pending`

**Steps:**
1. Create new request
2. Select **GET** method
3. Enter URL: `http://localhost:4000/api/complaints?status=Pending`
4. Click **Send**

---

## 🎯 Complete Test Sequence

### Recommended Testing Order:

1. ✅ **Register User** (Test 1)
2. ✅ **Login User** (Test 2) - Save token!
3. ✅ **Add Complaint** (Test 3) - Save _id!
4. ✅ **Get All Complaints** (Test 4)
5. ✅ **Get Single Complaint** (Test 5)
6. ✅ **AI Analysis** (Test 8)
7. ✅ **Search by Location** (Test 7)
8. ✅ **Filter by Category** (Test 10)
9. ✅ **Update Status** (Test 6) - Use token!
10. ✅ **Delete Complaint** (Test 9) - Use token!

---

## 💾 Save Your Collection

### To save all requests:

1. Click on **Collections** tab in Thunder Client
2. Click **New Collection**
3. Name it: "Complaint Management API"
4. Drag all your requests into this collection
5. You can export it later

---

## 📸 Screenshots Needed for Submission

Take screenshots of:

1. ✅ Register User - Request & Response
2. ✅ Login User - Request & Response (showing token)
3. ✅ Add Complaint - Request & Response
4. ✅ Get All Complaints - Response
5. ✅ Get Single Complaint - Response
6. ✅ Update Status - Request with Authorization header & Response
7. ✅ Search by Location - Response
8. ✅ AI Analysis - Request & Response
9. ✅ Delete Complaint - Request with Authorization header & Response
10. ✅ Filter by Category - Response

---

## ⚠️ Common Issues & Solutions

### Issue 1: 401 Unauthorized
**Solution:** Add Authorization header with Bearer token

### Issue 2: 404 Not Found
**Solution:** Check the URL, make sure backend is running on port 4000

### Issue 3: 400 Bad Request
**Solution:** Check JSON format, ensure all required fields are present

### Issue 4: Connection Refused
**Solution:** Make sure backend server is running

---

## 🎓 For Your ESE Submission

### What to Include:

1. **All 10+ API endpoint tests**
2. **Screenshots of each request and response**
3. **Show Authorization header for protected routes**
4. **Show different HTTP methods (GET, POST, PUT, DELETE)**
5. **Show successful responses (200, 201)**
6. **Show error handling (400, 401, 404)**

---

## 📋 Quick Reference

| Test | Method | URL | Auth Required |
|------|--------|-----|---------------|
| Register | POST | /api/auth/register | No |
| Login | POST | /api/auth/login | No |
| Add Complaint | POST | /api/complaints | No |
| Get All | GET | /api/complaints | No |
| Get One | GET | /api/complaints/:id | No |
| Update Status | PUT | /api/complaints/:id | Yes |
| Delete | DELETE | /api/complaints/:id | Yes |
| Search | GET | /api/complaints/search?location= | No |
| AI Analysis | POST | /api/ai/analyze | No |
| Filter Category | GET | /api/complaints?category= | No |
| Filter Status | GET | /api/complaints?status= | No |

---

## 🚀 Start Testing Now!

1. Open Thunder Client in VS Code
2. Follow the tests in order
3. Take screenshots of each test
4. Save all for your submission

**Good luck with your testing! 🎉**
