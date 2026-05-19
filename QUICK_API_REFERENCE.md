# Quick API Reference Card

## 🚀 Base URL
```
http://localhost:4000/api
```

---

## 📋 All Endpoints

### 1️⃣ Register User
```
POST /auth/register
Body: {
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

### 2️⃣ Login User
```
POST /auth/login
Body: {
  "email": "test@example.com",
  "password": "password123"
}
Response: { token: "..." } ← Save this!
```

### 3️⃣ Add Complaint
```
POST /complaints
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "title": "Water Leakage",
  "description": "Pipeline damaged",
  "category": "Water Supply",
  "location": "Ghaziabad"
}
Response: { _id: "..." } ← Save this!
```

### 4️⃣ Get All Complaints
```
GET /complaints
```

### 5️⃣ Get Single Complaint
```
GET /complaints/{id}
Replace {id} with actual complaint ID
```

### 6️⃣ Update Status (Protected)
```
PUT /complaints/{id}
Headers: Authorization: Bearer {token}
Body: {
  "status": "In Progress"
}
```

### 7️⃣ Delete Complaint (Protected)
```
DELETE /complaints/{id}
Headers: Authorization: Bearer {token}
```

### 8️⃣ Search by Location
```
GET /complaints/search?location=Ghaziabad
```

### 9️⃣ AI Analysis
```
POST /ai/analyze
Body: {
  "title": "Electricity Issue",
  "description": "Power outage",
  "category": "Electricity"
}
```

### 🔟 Filter by Category
```
GET /complaints?category=Water Supply
```

### 1️⃣1️⃣ Filter by Status
```
GET /complaints?status=Pending
```

---

## 🔑 Authorization Header Format

For protected routes (Update, Delete):
```
Key: Authorization
Value: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 📊 Status Codes

- ✅ 200 - Success
- ✅ 201 - Created
- ❌ 400 - Bad Request
- ❌ 401 - Unauthorized
- ❌ 404 - Not Found

---

## 🎯 Testing Order

1. Register → Get token
2. Login → Get token
3. Add Complaint → Get ID
4. Get All Complaints
5. Get Single Complaint
6. Update Status (use token)
7. Search/Filter
8. AI Analysis
9. Delete (use token)

---

## 📸 Screenshot Checklist

- [ ] Register request & response
- [ ] Login request & response (with token)
- [ ] Add complaint request & response
- [ ] Get all complaints response
- [ ] Update with Authorization header
- [ ] Delete with Authorization header
- [ ] Search results
- [ ] AI analysis results
- [ ] Filter results

---

**Print this and keep it handy while testing!**
