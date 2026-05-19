# Thunder Client - Screenshot Guide
## What to Capture for Each Test

---

## 📸 Screenshot Template

For each API test, capture:
1. **Request Section** (top half)
   - Method (GET/POST/PUT/DELETE)
   - URL
   - Headers (if any)
   - Body (if any)

2. **Response Section** (bottom half)
   - Status code (200, 201, etc.)
   - Response body (JSON)

---

## 🎯 Test 1: Register User

### What to Show:
```
Method: POST
URL: http://localhost:4000/api/auth/register
Body Tab: JSON selected
Body Content:
{
  "name": "Test User",
  "email": "testuser@example.com",
  "password": "password123"
}

Response:
Status: 201 Created
{
  "success": true,
  "data": {
    "_id": "674abc123...",
    "name": "Test User",
    "email": "testuser@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 📸 Capture:
- Full Thunder Client window
- Highlight the token in response

---

## 🎯 Test 2: Login User

### What to Show:
```
Method: POST
URL: http://localhost:4000/api/auth/login
Body Tab: JSON selected
Body Content:
{
  "email": "testuser@example.com",
  "password": "password123"
}

Response:
Status: 200 OK
{
  "success": true,
  "data": {
    "_id": "674abc123...",
    "name": "Test User",
    "email": "testuser@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 📸 Capture:
- Full request and response
- Circle/highlight the token

---

## 🎯 Test 3: Add Complaint

### What to Show:
```
Method: POST
URL: http://localhost:4000/api/complaints
Body Tab: JSON selected
Body Content:
{
  "name": "Rahul Kumar",
  "email": "rahul@gmail.com",
  "title": "Water Leakage Issue",
  "description": "Water pipeline damaged near market area",
  "category": "Water Supply",
  "location": "Ghaziabad"
}

Response:
Status: 201 Created
{
  "success": true,
  "message": "Complaint stored successfully",
  "data": {
    "_id": "674def456...",
    "name": "Rahul Kumar",
    "email": "rahul@gmail.com",
    "title": "Water Leakage Issue",
    "description": "Water pipeline damaged near market area",
    "category": "Water Supply",
    "location": "Ghaziabad",
    "status": "Pending",
    "priority": "Medium",
    "createdAt": "2025-05-19T10:30:00.000Z"
  }
}
```

### 📸 Capture:
- Full request with all fields
- Full response showing the created complaint
- Circle/highlight the _id

---

## 🎯 Test 4: Get All Complaints

### What to Show:
```
Method: GET
URL: http://localhost:4000/api/complaints
No Body needed

Response:
Status: 200 OK
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "674def456...",
      "name": "Rahul Kumar",
      "title": "Water Leakage Issue",
      "status": "Pending",
      ...
    }
  ]
}
```

### 📸 Capture:
- GET request
- Response showing array of complaints

---

## 🎯 Test 5: Update Status (Protected)

### What to Show:
```
Method: PUT
URL: http://localhost:4000/api/complaints/674def456...
Headers Tab:
  Key: Authorization
  Value: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Body Tab: JSON selected
Body Content:
{
  "status": "In Progress"
}

Response:
Status: 200 OK
{
  "success": true,
  "message": "Updated status shown",
  "data": {
    "_id": "674def456...",
    "status": "In Progress",
    "updatedAt": "2025-05-19T11:00:00.000Z"
  }
}
```

### 📸 Capture:
- **IMPORTANT:** Show Headers tab with Authorization
- Show Body tab with status update
- Show successful response

---

## 🎯 Test 6: Search by Location

### What to Show:
```
Method: GET
URL: http://localhost:4000/api/complaints/search?location=Ghaziabad
No Body needed

Response:
Status: 200 OK
{
  "success": true,
  "count": 1,
  "message": "Matching complaints displayed",
  "data": [
    {
      "_id": "674def456...",
      "location": "Ghaziabad",
      ...
    }
  ]
}
```

### 📸 Capture:
- URL with query parameter
- Response showing filtered results

---

## 🎯 Test 7: AI Analysis

### What to Show:
```
Method: POST
URL: http://localhost:4000/api/ai/analyze
Body Tab: JSON selected
Body Content:
{
  "title": "Electricity Outage",
  "description": "Critical power failure affecting entire area",
  "category": "Electricity"
}

Response:
Status: 200 OK
{
  "success": true,
  "message": "AI analysis completed",
  "data": {
    "priority": "High",
    "department": "Electricity Department",
    "summary": "Critical power failure requiring immediate attention",
    "autoResponse": "Dear Electricity complaint registrant..."
  }
}
```

### 📸 Capture:
- Request with complaint details
- **AI analysis results** (priority, department, summary, response)

---

## 🎯 Test 8: Delete Complaint (Protected)

### What to Show:
```
Method: DELETE
URL: http://localhost:4000/api/complaints/674def456...
Headers Tab:
  Key: Authorization
  Value: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
No Body needed

Response:
Status: 200 OK
{
  "success": true,
  "message": "Complaint removed",
  "data": {}
}
```

### 📸 Capture:
- DELETE method
- **IMPORTANT:** Show Headers tab with Authorization
- Show successful deletion response

---

## 🎯 Test 9: Filter by Category

### What to Show:
```
Method: GET
URL: http://localhost:4000/api/complaints?category=Water Supply
No Body needed

Response:
Status: 200 OK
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

### 📸 Capture:
- URL with category parameter
- Filtered results

---

## 🎯 Test 10: Error Case - Unauthorized

### What to Show:
```
Method: PUT
URL: http://localhost:4000/api/complaints/674def456...
No Authorization Header (intentionally)
Body:
{
  "status": "Resolved"
}

Response:
Status: 401 Unauthorized
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### 📸 Capture:
- Request WITHOUT Authorization header
- 401 error response
- This shows your security is working!

---

## 📋 Screenshot Checklist

### Must Have Screenshots:

1. ✅ **Register** - Request + Response (201)
2. ✅ **Login** - Request + Response (200) with token
3. ✅ **Add Complaint** - Request + Response (201) with _id
4. ✅ **Get All** - Response (200) with array
5. ✅ **Get Single** - Response (200) with one complaint
6. ✅ **Update Status** - Headers + Body + Response (200)
7. ✅ **Delete** - Headers + Response (200)
8. ✅ **Search** - URL with query + Response
9. ✅ **AI Analysis** - Request + AI Response
10. ✅ **Filter** - URL with filter + Response
11. ✅ **Error Case** - 401 Unauthorized

### Optional but Good:

12. ✅ **Validation Error** - Missing required field (400)
13. ✅ **Not Found** - Invalid ID (404)
14. ✅ **Filter by Status** - Different filter

---

## 💡 Pro Tips for Screenshots

### 1. Make it Clear
- Use full window capture
- Don't crop important parts
- Show both request and response

### 2. Highlight Important Parts
- Circle the token in login response
- Circle the _id in add complaint response
- Highlight Authorization header

### 3. Show Different Scenarios
- Success cases (200, 201)
- Error cases (400, 401, 404)
- With and without authentication

### 4. Organize Your Screenshots
Name them clearly:
- `01_register_request_response.png`
- `02_login_with_token.png`
- `03_add_complaint.png`
- `04_get_all_complaints.png`
- `05_update_with_auth_header.png`
- etc.

---

## 🎓 For Your Submission Document

### Create a Table:

| Test # | Endpoint | Method | Screenshot |
|--------|----------|--------|------------|
| 1 | /api/auth/register | POST | 01_register.png |
| 2 | /api/auth/login | POST | 02_login.png |
| 3 | /api/complaints | POST | 03_add_complaint.png |
| 4 | /api/complaints | GET | 04_get_all.png |
| 5 | /api/complaints/:id | GET | 05_get_single.png |
| 6 | /api/complaints/:id | PUT | 06_update_status.png |
| 7 | /api/complaints/:id | DELETE | 07_delete.png |
| 8 | /api/complaints/search | GET | 08_search.png |
| 9 | /api/ai/analyze | POST | 09_ai_analysis.png |
| 10 | Error Case | - | 10_unauthorized.png |

---

## ✅ Quality Check

Before submitting, verify each screenshot shows:
- [ ] Clear URL
- [ ] Correct HTTP method
- [ ] Request body (if applicable)
- [ ] Authorization header (for protected routes)
- [ ] Status code
- [ ] Response body
- [ ] No personal/sensitive data visible

---

**Now you're ready to take professional API testing screenshots! 📸**
