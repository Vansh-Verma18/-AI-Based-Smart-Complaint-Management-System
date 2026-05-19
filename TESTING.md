# Testing Guide

This document outlines all test cases for the AI-Based Smart Complaint Management System.

## Backend API Testing

### Authentication Tests

#### Test Case 1: User Registration
**Endpoint**: `POST /api/auth/register`

**Valid Registration**
```json
Request:
{
  "name": "Rahul Kumar",
  "email": "rahul@gmail.com",
  "password": "password123"
}

Expected Output:
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Rahul Kumar",
    "email": "rahul@gmail.com",
    "role": "user",
    "token": "..."
  }
}
Status: 201
```

**Duplicate Email**
```json
Request: Same as above (second time)

Expected Output:
{
  "success": false,
  "message": "User already exists"
}
Status: 400
```

#### Test Case 2: User Login
**Endpoint**: `POST /api/auth/login`

**Valid Login**
```json
Request:
{
  "email": "rahul@gmail.com",
  "password": "password123"
}

Expected Output:
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "Rahul Kumar",
    "email": "rahul@gmail.com",
    "role": "user",
    "token": "..."
  }
}
Status: 200
```

**Invalid Password**
```json
Request:
{
  "email": "rahul@gmail.com",
  "password": "wrongpassword"
}

Expected Output:
{
  "success": false,
  "message": "Invalid credentials"
}
Status: 401 (Unauthorized error)
```

**Access Without Token**
```
Request: GET /api/auth/me
Headers: No Authorization header

Expected Output:
{
  "success": false,
  "message": "Not authorized to access this route"
}
Status: 401 (Access denied)
```

### Complaint Tests

#### Test Case 3: Add Complaint
**Endpoint**: `POST /api/complaints`

**Valid Complaint**
```json
Request:
{
  "name": "Rahul Kumar",
  "email": "rahul@gmail.com",
  "title": "Water Leakage Issue",
  "description": "Water pipeline damaged near market area.",
  "category": "Water Supply",
  "location": "Ghaziabad"
}

Expected Output:
{
  "success": true,
  "message": "Complaint stored successfully",
  "data": {
    "_id": "...",
    "name": "Rahul Kumar",
    "email": "rahul@gmail.com",
    "title": "Water Leakage Issue",
    "description": "Water pipeline damaged near market area.",
    "category": "Water Supply",
    "location": "Ghaziabad",
    "status": "Pending",
    "priority": "Medium",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
Status: 201
```

**Missing Title Field**
```json
Request:
{
  "name": "Rahul Kumar",
  "email": "rahul@gmail.com",
  "description": "Water pipeline damaged",
  "category": "Water Supply",
  "location": "Ghaziabad"
}

Expected Output:
{
  "success": false,
  "message": "Please provide all required fields"
}
Status: 400 (Validation error)
```

**Invalid Email**
```json
Request:
{
  "name": "Rahul Kumar",
  "email": "invalid-email",
  "title": "Water Leakage",
  "description": "Water pipeline damaged",
  "category": "Water Supply",
  "location": "Ghaziabad"
}

Expected Output:
{
  "success": false,
  "error": "Please provide a valid email"
}
Status: 400 (Error message)
```

#### Test Case 4: Get All Complaints
**Endpoint**: `GET /api/complaints`

```json
Expected Output:
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "...",
      "name": "Rahul Kumar",
      "title": "Water Leakage Issue",
      ...
    },
    ...
  ]
}
Status: 200 (Complaints displayed)
```

#### Test Case 5: Update Complaint Status
**Endpoint**: `PUT /api/complaints/:id`
**Headers**: `Authorization: Bearer <token>`

```json
Request:
{
  "status": "In Progress"
}

Expected Output:
{
  "success": true,
  "message": "Updated status shown",
  "data": {
    "_id": "...",
    "status": "In Progress",
    "updatedAt": "..."
  }
}
Status: 200
```

#### Test Case 6: Delete Complaint
**Endpoint**: `DELETE /api/complaints/:id`
**Headers**: `Authorization: Bearer <token>`

```json
Expected Output:
{
  "success": true,
  "message": "Complaint removed",
  "data": {}
}
Status: 200
```

#### Test Case 7: Search by Location
**Endpoint**: `GET /api/complaints/search?location=Ghaziabad`

```json
Expected Output:
{
  "success": true,
  "count": 3,
  "message": "Matching complaints displayed",
  "data": [
    {
      "_id": "...",
      "location": "Ghaziabad",
      ...
    }
  ]
}
Status: 200
```

### AI Analysis Tests

#### Test Case 8: AI Complaint Analyzer
**Endpoint**: `POST /api/ai/analyze`

**Water Leakage**
```json
Request:
{
  "title": "Water Leakage Issue",
  "description": "Urgent water pipeline burst near market",
  "category": "Water Supply"
}

Expected AI Output:
{
  "success": true,
  "message": "AI analysis completed",
  "data": {
    "priority": "High",
    "department": "Water Department",
    "summary": "Urgent water pipeline burst requiring immediate attention",
    "autoResponse": "Your complaint has been marked as high priority..."
  }
}
Status: 200
```

**Electricity Issue**
```json
Request:
{
  "title": "Power Outage",
  "description": "Critical electricity failure affecting entire area",
  "category": "Electricity"
}

Expected AI Output:
{
  "priority": "Critical",
  "department": "Electricity Department",
  ...
}
Status: 200 (High priority alert)
```

**Garbage Complaint**
```json
Request:
{
  "title": "Garbage Not Collected",
  "description": "Garbage has not been collected for 3 days",
  "category": "Garbage"
}

Expected AI Output:
{
  "priority": "Medium",
  "department": "Sanitation Department",
  ...
}
Status: 200
```

**Long Complaint Text**
```json
Request:
{
  "title": "Multiple Issues",
  "description": "Very long description with multiple paragraphs describing various issues in detail...",
  "category": "Other"
}

Expected AI Output:
{
  "summary": "Brief AI-generated summary of the complaint",
  ...
}
Status: 200 (AI-generated summary)
```

## Frontend Integration Tests

### Test Case 9: Submit Complaint from Frontend
**Action**: Fill and submit complaint form

**Expected Result**:
- Form validation works
- Data saved successfully in database
- Success message displayed
- Redirect to complaints list

### Test Case 10: Fetch Complaints
**Action**: Navigate to complaints page

**Expected Result**:
- All complaints displayed
- Correct status badges shown
- Priority badges displayed
- Filtering works correctly

### Test Case 11: Update Complaint Status
**Action**: Login, view complaint, update status

**Expected Result**:
- Status dropdown shows current status
- Update button works
- Updated status shown immediately
- Success message displayed

### Test Case 12: Delete Complaint
**Action**: Login, view complaint, click delete

**Expected Result**:
- Confirmation dialog appears
- Complaint removed from database
- Redirect to complaints list

## MongoDB Schema Validation Tests

### Test Case 13: Schema Validation

**Valid Document**
```javascript
{
  name: "John Doe",
  email: "john@example.com",
  title: "Test Complaint",
  description: "Test description",
  category: "Water Supply",
  location: "Delhi",
  status: "Pending"
}
Result: Document saved successfully
```

**Invalid Email Format**
```javascript
{
  name: "John Doe",
  email: "invalid-email",
  ...
}
Result: Validation error - "Please provide a valid email"
```

**Missing Required Field**
```javascript
{
  name: "John Doe",
  email: "john@example.com",
  // title is missing
  description: "Test",
  category: "Water Supply",
  location: "Delhi"
}
Result: Validation error - "Please provide complaint title"
```

## Security Tests

### Test Case 14: Password Encryption
**Action**: Register user and check database

**Expected Result**:
- Password stored in encrypted format (bcrypt hash)
- Original password not visible in database
- Hash starts with "$2a$" or "$2b$"

### Test Case 15: JWT Token
**Action**: Login and receive token

**Expected Result**:
- Token generated successfully
- Token contains user ID
- Token expires after 30 days
- Protected routes require valid token

### Test Case 16: Protected Routes
**Action**: Access protected route without token

**Expected Result**:
- Access denied
- 401 Unauthorized error
- Error message: "Not authorized to access this route"

## Performance Tests

### Test Case 17: Load Testing
- Submit 100 complaints
- Fetch all complaints
- Measure response time
- Expected: < 2 seconds for most operations

### Test Case 18: Search Performance
- Search with various location queries
- Test partial matches
- Expected: Results within 1 second

## Test Checklist for Documentation

- [ ] All API endpoints tested with Postman/Thunder Client
- [ ] Screenshots of successful requests captured
- [ ] Screenshots of error cases captured
- [ ] MongoDB documents screenshots taken
- [ ] Frontend form submission tested
- [ ] AI analysis tested and documented
- [ ] Authentication flow tested
- [ ] Status update functionality tested
- [ ] Search and filter tested
- [ ] Deployment tested on Render
- [ ] Live URLs tested for all endpoints

## Notes for Testing

1. Use Postman or Thunder Client for API testing
2. Take screenshots of all test cases
3. Document any errors or unexpected behavior
4. Test both success and failure scenarios
5. Verify database changes after each operation
6. Test with different user roles (user, admin)
7. Test edge cases (empty strings, special characters, etc.)
8. Verify CORS settings work correctly
9. Test on different browsers for frontend
10. Test responsive design on mobile devices
