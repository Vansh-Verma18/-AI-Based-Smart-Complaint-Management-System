# System Architecture & Flow Diagrams

Visual representation of the AI-Based Smart Complaint Management System architecture.

---

## 🏗️ High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                         │
│                                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │Dashboard │  │ Register │  │  Login   │  │Complaint │   │
│  │   Page   │  │   Page   │  │   Page   │  │   Form   │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                               │
│  ┌──────────┐  ┌──────────┐                                 │
│  │Complaint │  │Complaint │                                 │
│  │   List   │  │  Detail  │                                 │
│  └──────────┘  └──────────┘                                 │
│                                                               │
│                    React.js (Port 3000)                      │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            │ HTTP/HTTPS
                            │ REST API Calls
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                      APPLICATION LAYER                       │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                    Express.js Server                  │  │
│  │                                                        │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐ │  │
│  │  │    Auth     │  │  Complaint  │  │     AI      │ │  │
│  │  │   Routes    │  │   Routes    │  │   Routes    │ │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘ │  │
│  │                                                        │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐ │  │
│  │  │    Auth     │  │  Complaint  │  │     AI      │ │  │
│  │  │ Controller  │  │ Controller  │  │ Controller  │ │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘ │  │
│  │                                                        │  │
│  │  ┌─────────────────────────────────────────────────┐ │  │
│  │  │              Middleware Layer                    │ │  │
│  │  │  • JWT Authentication                            │ │  │
│  │  │  • Error Handling                                │ │  │
│  │  │  • CORS                                          │ │  │
│  │  └─────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                               │
│                   Node.js + Express (Port 5000)              │
└───────────────┬───────────────────────────┬─────────────────┘
                │                           │
                │                           │
                ↓                           ↓
┌───────────────────────────┐   ┌─────────────────────────┐
│      DATABASE LAYER       │   │      AI LAYER           │
│                           │   │                         │
│  ┌─────────────────────┐ │   │  ┌──────────────────┐  │
│  │   MongoDB Atlas     │ │   │  │   OpenAI API     │  │
│  │                     │ │   │  │  GPT-3.5-turbo   │  │
│  │  ┌──────────────┐  │ │   │  └──────────────────┘  │
│  │  │    Users     │  │ │   │                         │
│  │  │  Collection  │  │ │   │  ┌──────────────────┐  │
│  │  └──────────────┘  │ │   │  │   Fallback       │  │
│  │                     │ │   │  │  Rule-based      │  │
│  │  ┌──────────────┐  │ │   │  │   Analysis       │  │
│  │  │  Complaints  │  │ │   │  └──────────────────┘  │
│  │  │  Collection  │  │ │   │                         │
│  │  └──────────────┘  │ │   └─────────────────────────┘
│  └─────────────────────┘ │
│                           │
└───────────────────────────┘
```

---

## 🔄 Request Flow Diagram

### User Registration Flow
```
User → Register Form → POST /api/auth/register → Validate Input
                                                        ↓
                                                  Hash Password
                                                        ↓
                                                  Save to MongoDB
                                                        ↓
                                                  Generate JWT
                                                        ↓
                                                  Return Token
                                                        ↓
User ← Success Message ← Response ← Store in localStorage
```

### Complaint Submission Flow
```
User → Complaint Form → Fill Details → Click "AI Analysis"
                                              ↓
                                    POST /api/ai/analyze
                                              ↓
                                    OpenAI API Call
                                              ↓
                                    AI Analysis Results
                                    • Priority
                                    • Department
                                    • Summary
                                    • Auto Response
                                              ↓
                                    Display to User
                                              ↓
User → Click "Submit" → POST /api/complaints
                                              ↓
                                    Validate Input
                                              ↓
                                    Save to MongoDB
                                              ↓
                                    Return Success
                                              ↓
User ← Redirect to Complaints List
```

### Authentication Flow
```
┌──────────┐
│  User    │
└────┬─────┘
     │
     │ 1. Login Request
     ↓
┌──────────────────┐
│  Login Page      │
└────┬─────────────┘
     │
     │ 2. POST /api/auth/login
     ↓
┌──────────────────┐
│  Auth Controller │
└────┬─────────────┘
     │
     │ 3. Verify Credentials
     ↓
┌──────────────────┐
│  User Model      │
└────┬─────────────┘
     │
     │ 4. Compare Password
     ↓
┌──────────────────┐
│  bcrypt          │
└────┬─────────────┘
     │
     │ 5. Generate JWT
     ↓
┌──────────────────┐
│  jsonwebtoken    │
└────┬─────────────┘
     │
     │ 6. Return Token
     ↓
┌──────────────────┐
│  Response        │
└────┬─────────────┘
     │
     │ 7. Store Token
     ↓
┌──────────────────┐
│  localStorage    │
└────┬─────────────┘
     │
     │ 8. Redirect
     ↓
┌──────────────────┐
│  Dashboard       │
└──────────────────┘
```

---

## 📊 Data Flow Diagram

### Level 0: Context Diagram
```
                    ┌─────────────┐
                    │    User     │
                    └──────┬──────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ↓                  ↓                  ↓
   Register          Submit Complaint    Track Status
        │                  │                  │
        └──────────────────┼──────────────────┘
                           │
                           ↓
              ┌────────────────────────┐
              │  Complaint Management  │
              │        System          │
              └────────────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ↓                  ↓                  ↓
   Store Data        AI Analysis        Send Updates
        │                  │                  │
        ↓                  ↓                  ↓
   ┌─────────┐      ┌──────────┐      ┌──────────┐
   │MongoDB  │      │OpenAI API│      │   User   │
   └─────────┘      └──────────┘      └──────────┘
```

### Level 1: Detailed Data Flow
```
┌──────────┐
│   User   │
└────┬─────┘
     │
     │ Complaint Details
     ↓
┌─────────────────────┐
│ Complaint Form      │
│ • Name              │
│ • Email             │
│ • Title             │
│ • Description       │
│ • Category          │
│ • Location          │
└────┬────────────────┘
     │
     │ Submit
     ↓
┌─────────────────────┐
│ Validation Layer    │
│ • Check required    │
│ • Validate email    │
│ • Sanitize input    │
└────┬────────────────┘
     │
     │ Valid Data
     ↓
┌─────────────────────┐
│ AI Analysis         │
│ • Detect priority   │
│ • Recommend dept    │
│ • Generate summary  │
│ • Create response   │
└────┬────────────────┘
     │
     │ Enriched Data
     ↓
┌─────────────────────┐
│ Database Storage    │
│ • Save complaint    │
│ • Generate ID       │
│ • Set timestamps    │
└────┬────────────────┘
     │
     │ Confirmation
     ↓
┌─────────────────────┐
│ Response to User    │
│ • Success message   │
│ • Complaint ID      │
│ • AI analysis       │
└─────────────────────┘
```

---

## 🗄️ Database Schema Diagram

```
┌─────────────────────────────────────────┐
│              Users Collection            │
├─────────────────────────────────────────┤
│ _id          : ObjectId (PK)            │
│ name         : String                   │
│ email        : String (Unique)          │
│ password     : String (Hashed)          │
│ role         : String (user/admin)      │
│ createdAt    : Date                     │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│          Complaints Collection           │
├─────────────────────────────────────────┤
│ _id          : ObjectId (PK)            │
│ name         : String                   │
│ email        : String                   │
│ title        : String                   │
│ description  : String                   │
│ category     : String (Enum)            │
│ location     : String                   │
│ status       : String (Enum)            │
│ priority     : String (Enum)            │
│ department   : String                   │
│ aiSummary    : String                   │
│ autoResponse : String                   │
│ createdAt    : Date                     │
│ updatedAt    : Date                     │
└─────────────────────────────────────────┘

Relationships:
• No direct foreign key relationship
• Users can view/update any complaint (if authenticated)
• Admin users have additional privileges
```

---

## 🔐 Security Architecture

```
┌─────────────────────────────────────────────────────┐
│                   Security Layers                    │
├─────────────────────────────────────────────────────┤
│                                                       │
│  Layer 1: Input Validation                          │
│  ┌───────────────────────────────────────────────┐ │
│  │ • Email format validation                     │ │
│  │ • Required field checks                       │ │
│  │ • Data type validation                        │ │
│  │ • Length restrictions                         │ │
│  └───────────────────────────────────────────────┘ │
│                                                       │
│  Layer 2: Authentication                            │
│  ┌───────────────────────────────────────────────┐ │
│  │ • JWT token generation                        │ │
│  │ • Token verification                          │ │
│  │ • Token expiration (30 days)                  │ │
│  │ • Bearer token in headers                     │ │
│  └───────────────────────────────────────────────┘ │
│                                                       │
│  Layer 3: Password Security                         │
│  ┌───────────────────────────────────────────────┐ │
│  │ • bcrypt hashing (10 rounds)                  │ │
│  │ • No plain text storage                       │ │
│  │ • Secure comparison                           │ │
│  │ • Minimum length requirement                  │ │
│  └───────────────────────────────────────────────┘ │
│                                                       │
│  Layer 4: Route Protection                          │
│  ┌───────────────────────────────────────────────┐ │
│  │ • Middleware authentication                   │ │
│  │ • Role-based access control                   │ │
│  │ • Protected endpoints                         │ │
│  │ • Authorization checks                        │ │
│  └───────────────────────────────────────────────┘ │
│                                                       │
│  Layer 5: Error Handling                            │
│  ┌───────────────────────────────────────────────┐ │
│  │ • No sensitive data in errors                 │ │
│  │ • Generic error messages                      │ │
│  │ • Proper HTTP status codes                    │ │
│  │ • Logging without exposing data               │ │
│  └───────────────────────────────────────────────┘ │
│                                                       │
└─────────────────────────────────────────────────────┘
```

---

## 🤖 AI Integration Flow

```
┌──────────────────────────────────────────────────────┐
│              AI Analysis Pipeline                     │
└──────────────────────────────────────────────────────┘

Input: Complaint Data
  │
  ├─ Title: "Water Leakage Issue"
  ├─ Description: "Water pipeline damaged..."
  └─ Category: "Water Supply"
  │
  ↓
┌─────────────────────────────────────┐
│  Step 1: Prepare AI Prompt          │
│  • System role: Complaint analyst   │
│  • User message: Complaint details  │
│  • Request: Analysis format         │
└────────────┬────────────────────────┘
             │
             ↓
┌─────────────────────────────────────┐
│  Step 2: Call OpenAI API            │
│  • Model: GPT-3.5-turbo             │
│  • Temperature: 0.7                 │
│  • Max tokens: 500                  │
└────────────┬────────────────────────┘
             │
             ↓
┌─────────────────────────────────────┐
│  Step 3: Parse AI Response          │
│  • Extract priority                 │
│  • Extract department               │
│  • Extract summary                  │
│  • Extract auto-response            │
└────────────┬────────────────────────┘
             │
             ↓
┌─────────────────────────────────────┐
│  Step 4: Fallback (if API fails)    │
│  • Rule-based priority detection    │
│  • Category-to-department mapping   │
│  • Template-based responses         │
└────────────┬────────────────────────┘
             │
             ↓
Output: AI Analysis
  │
  ├─ Priority: "High"
  ├─ Department: "Water Department"
  ├─ Summary: "Urgent water pipeline..."
  └─ Auto Response: "Dear user, your..."
```

---

## 🚀 Deployment Architecture

```
┌─────────────────────────────────────────────────────┐
│                  Production Environment              │
└─────────────────────────────────────────────────────┘

┌──────────────────────┐
│   User's Browser     │
└──────────┬───────────┘
           │
           │ HTTPS
           ↓
┌──────────────────────┐
│   Render CDN         │
│   (Static Site)      │
│                      │
│   React Frontend     │
│   • HTML/CSS/JS      │
│   • Optimized Build  │
│   • Gzip Compression │
└──────────┬───────────┘
           │
           │ API Calls
           ↓
┌──────────────────────┐
│   Render Web Service │
│   (Node.js)          │
│                      │
│   Express Backend    │
│   • API Endpoints    │
│   • Business Logic   │
│   • AI Integration   │
└──────────┬───────────┘
           │
           ├─────────────────┐
           │                 │
           ↓                 ↓
┌──────────────────┐  ┌──────────────────┐
│  MongoDB Atlas   │  │   OpenAI API     │
│  (Database)      │  │   (AI Service)   │
│                  │  │                  │
│  • Users         │  │  • GPT-3.5       │
│  • Complaints    │  │  • Analysis      │
└──────────────────┘  └──────────────────┘

Environment Variables:
├─ Frontend: REACT_APP_API_URL
└─ Backend: MONGODB_URI, JWT_SECRET, AI_API_KEY
```

---

## 📱 Component Hierarchy

```
App
├── Navbar
│   ├── Logo
│   ├── Navigation Links
│   └── Auth Status
│
├── Routes
│   ├── Dashboard
│   │   ├── Hero Section
│   │   ├── Features Grid
│   │   └── CTA Buttons
│   │
│   ├── Register
│   │   └── Registration Form
│   │       ├── Name Input
│   │       ├── Email Input
│   │       ├── Password Input
│   │       └── Submit Button
│   │
│   ├── Login
│   │   └── Login Form
│   │       ├── Email Input
│   │       ├── Password Input
│   │       └── Submit Button
│   │
│   ├── ComplaintForm
│   │   ├── Form Fields
│   │   ├── AI Analysis Button
│   │   ├── AI Results Display
│   │   └── Submit Button
│   │
│   ├── ComplaintList
│   │   ├── Filter Controls
│   │   ├── Search Bar
│   │   └── Complaint Cards
│   │       ├── Title
│   │       ├── Description
│   │       ├── Status Badge
│   │       └── Priority Badge
│   │
│   └── ComplaintDetail
│       ├── Complaint Info
│       ├── AI Analysis Display
│       ├── Status Update Form
│       └── Action Buttons
│
└── Footer
    └── Copyright Info
```

---

## 🔄 State Management Flow

```
┌─────────────────────────────────────────┐
│         Application State               │
├─────────────────────────────────────────┤
│                                         │
│  Global State (App.js)                  │
│  ├─ user: { name, email, token, role } │
│  └─ setUser: function                   │
│                                         │
│  Component State                        │
│  ├─ ComplaintForm                       │
│  │  ├─ formData                         │
│  │  ├─ aiAnalysis                       │
│  │  ├─ loading                          │
│  │  └─ error                            │
│  │                                      │
│  ├─ ComplaintList                       │
│  │  ├─ complaints[]                     │
│  │  ├─ filters                          │
│  │  └─ loading                          │
│  │                                      │
│  └─ ComplaintDetail                     │
│     ├─ complaint                        │
│     ├─ newStatus                        │
│     └─ loading                          │
│                                         │
│  Local Storage                          │
│  └─ user: JSON string                   │
│                                         │
└─────────────────────────────────────────┘
```

---

## 📊 API Response Flow

```
Request → Middleware → Controller → Model → Database
                                                │
                                                ↓
Response ← Format ← Process ← Query Result ← Data
```

### Example: Get All Complaints
```
GET /api/complaints?category=Water Supply&status=Pending
    │
    ↓
┌─────────────────────┐
│  Express Router     │
└──────┬──────────────┘
       │
       ↓
┌─────────────────────┐
│  Complaint          │
│  Controller         │
│  • Parse query      │
│  • Build filter     │
└──────┬──────────────┘
       │
       ↓
┌─────────────────────┐
│  Mongoose Model     │
│  • Find query       │
│  • Apply filter     │
│  • Sort results     │
└──────┬──────────────┘
       │
       ↓
┌─────────────────────┐
│  MongoDB            │
│  • Execute query    │
│  • Return documents │
└──────┬──────────────┘
       │
       ↓
┌─────────────────────┐
│  Format Response    │
│  {                  │
│    success: true,   │
│    count: 5,        │
│    data: [...]      │
│  }                  │
└──────┬──────────────┘
       │
       ↓
    Client
```

---

This architecture documentation provides a comprehensive visual understanding of the system's structure, data flow, and component interactions.
