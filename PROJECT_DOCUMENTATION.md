# AI-Based Smart Complaint Management System
## Complete Project Documentation

### Project Overview
This is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) application that enables users to register and track complaints online. The system leverages AI APIs to automatically classify complaint priority, generate automated responses, and recommend the appropriate department for handling each complaint.

---

## Table of Contents
1. [Features](#features)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Installation Guide](#installation-guide)
5. [API Documentation](#api-documentation)
6. [Database Schema](#database-schema)
7. [AI Integration](#ai-integration)
8. [Authentication & Security](#authentication--security)
9. [Frontend Components](#frontend-components)
10. [Deployment](#deployment)
11. [Testing](#testing)

---

## Features

### Core Features
- ✅ **Complaint Registration**: Users can submit detailed complaints
- ✅ **Complaint Tracking**: Real-time status tracking and updates
- ✅ **AI-Based Analysis**: Automatic priority detection and department recommendation
- ✅ **Secure Authentication**: JWT-based authentication with bcrypt password hashing
- ✅ **Search & Filter**: Advanced search by location, category, and status
- ✅ **Responsive Design**: Mobile-friendly interface

### AI Features
- 🤖 **Priority Detection**: Automatically classifies complaints as Low, Medium, High, or Critical
- 🤖 **Department Recommendation**: Suggests the appropriate department
- 🤖 **Complaint Summarization**: Generates concise summaries of long complaints
- 🤖 **Auto-Response Generation**: Creates professional responses for users

---

## Technology Stack

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT**: JSON Web Tokens for authentication
- **bcryptjs**: Password hashing
- **Axios**: HTTP client for AI API calls

### Frontend
- **React.js**: UI library
- **React Router**: Client-side routing
- **Axios**: API communication
- **CSS3**: Styling

### AI Integration
- **OpenAI API**: GPT-3.5-turbo for complaint analysis
- Alternative: Google Gemini API

### Deployment
- **Render**: Cloud platform for hosting
- **MongoDB Atlas**: Cloud database

---

## Project Structure

```
complaint-management-system/
│
├── backend/
│   ├── config/
│   │   └── db.js                 # Database connection
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   ├── complaintController.js # Complaint CRUD operations
│   │   └── aiController.js       # AI analysis logic
│   ├── middleware/
│   │   ├── auth.js               # JWT authentication middleware
│   │   └── errorHandler.js       # Error handling middleware
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── Complaint.js          # Complaint schema
│   ├── routes/
│   │   ├── authRoutes.js         # Authentication routes
│   │   ├── complaintRoutes.js    # Complaint routes
│   │   └── aiRoutes.js           # AI analysis routes
│   ├── .env.example              # Environment variables template
│   ├── package.json              # Backend dependencies
│   └── server.js                 # Express server setup
│
├── frontend/
│   ├── public/
│   │   └── index.html            # HTML template
│   ├── src/
│   │   ├── components/           # Reusable components
│   │   ├── pages/
│   │   │   ├── Dashboard.js      # Home page
│   │   │   ├── Login.js          # Login page
│   │   │   ├── Register.js       # Registration page
│   │   │   ├── ComplaintForm.js  # Complaint submission form
│   │   │   ├── ComplaintList.js  # List all complaints
│   │   │   └── ComplaintDetail.js # Single complaint view
│   │   ├── services/
│   │   │   └── api.js            # API service layer
│   │   ├── App.js                # Main app component
│   │   ├── App.css               # App styles
│   │   ├── index.js              # React entry point
│   │   └── index.css             # Global styles
│   ├── .env.example              # Frontend environment variables
│   └── package.json              # Frontend dependencies
│
├── .gitignore                    # Git ignore file
├── README.md                     # Project readme
├── DEPLOYMENT.md                 # Deployment guide
├── TESTING.md                    # Testing documentation
└── PROJECT_DOCUMENTATION.md      # This file
```

---

## Installation Guide

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Git

### Backend Setup

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Create .env file**
```bash
cp .env.example .env
```

4. **Configure environment variables**
```env
MONGODB_URI=mongodb://localhost:27017/complaints
JWT_SECRET=your_secret_key_here
AI_API_KEY=your_openai_api_key
PORT=5000
NODE_ENV=development
```

5. **Start the server**
```bash
npm start
```

Server will run on http://localhost:5000

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Create .env file**
```bash
cp .env.example .env
```

4. **Configure environment variables**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

5. **Start the development server**
```bash
npm start
```

Frontend will run on http://localhost:3000

---

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### 1. Register User
```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 2. Login User
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 3. Get Current User
```http
GET /api/auth/me
```

**Headers:**
```
Authorization: Bearer <token>
```

### Complaint Endpoints

#### 1. Add Complaint
```http
POST /api/complaints
```

**Request Body:**
```json
{
  "name": "Rahul Kumar",
  "email": "rahul@gmail.com",
  "title": "Water Leakage Issue",
  "description": "Water pipeline damaged near market area.",
  "category": "Water Supply",
  "location": "Ghaziabad"
}
```

**Response:**
```json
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
    "createdAt": "2025-05-19T10:30:00.000Z",
    "updatedAt": "2025-05-19T10:30:00.000Z"
  }
}
```

#### 2. Get All Complaints
```http
GET /api/complaints
```

**Query Parameters:**
- `category` (optional): Filter by category
- `status` (optional): Filter by status

**Example:**
```http
GET /api/complaints?category=Water Supply&status=Pending
```

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [...]
}
```

#### 3. Get Single Complaint
```http
GET /api/complaints/:id
```

#### 4. Update Complaint Status
```http
PUT /api/complaints/:id
```

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "status": "In Progress"
}
```

#### 5. Delete Complaint
```http
DELETE /api/complaints/:id
```

**Headers:**
```
Authorization: Bearer <token>
```

#### 6. Search by Location
```http
GET /api/complaints/search?location=Ghaziabad
```

### AI Analysis Endpoint

#### AI Complaint Analyzer
```http
POST /api/ai/analyze
```

**Request Body:**
```json
{
  "title": "Water Leakage Issue",
  "description": "Water pipeline damaged near market area.",
  "category": "Water Supply",
  "complaintId": "..." // Optional
}
```

**Response:**
```json
{
  "success": true,
  "message": "AI analysis completed",
  "data": {
    "priority": "High",
    "department": "Water Department",
    "summary": "Water pipeline damage requiring immediate attention",
    "autoResponse": "Dear Water Supply complaint registrant, Thank you for bringing this matter to our attention..."
  }
}
```

---

## Database Schema

### User Schema
```javascript
{
  name: String (required),
  email: String (required, unique, validated),
  password: String (required, hashed, min 6 chars),
  role: String (enum: ['user', 'admin'], default: 'user'),
  createdAt: Date (default: Date.now)
}
```

### Complaint Schema
```javascript
{
  name: String (required),
  email: String (required, validated),
  title: String (required),
  description: String (required),
  category: String (required, enum: ['Water Supply', 'Electricity', 'Garbage', 'Road', 'Street Light', 'Other']),
  location: String (required),
  status: String (enum: ['Pending', 'In Progress', 'Resolved', 'Rejected'], default: 'Pending'),
  priority: String (enum: ['Low', 'Medium', 'High', 'Critical'], default: 'Medium'),
  department: String,
  aiSummary: String,
  autoResponse: String,
  createdAt: Date (default: Date.now),
  updatedAt: Date (default: Date.now)
}
```

---

## AI Integration

### OpenAI Integration

The system uses OpenAI's GPT-3.5-turbo model for complaint analysis.

**Configuration:**
```javascript
const response = await axios.post(
  'https://api.openai.com/v1/chat/completions',
  {
    model: 'gpt-3.5-turbo',
    messages: [
      {
        role: 'system',
        content: 'You are a complaint analysis assistant...'
      },
      {
        role: 'user',
        content: `Analyze this complaint: ...`
      }
    ]
  },
  {
    headers: {
      'Authorization': `Bearer ${process.env.AI_API_KEY}`
    }
  }
);
```

### Fallback Rule-Based Analysis

If AI API fails, the system uses rule-based analysis:

**Priority Detection:**
- Critical: Contains keywords like "urgent", "emergency", "critical"
- High: Contains keywords like "broken", "damaged", "leaking"
- Medium: Default priority

**Department Mapping:**
- Water Supply → Water Department
- Electricity → Electricity Department
- Garbage → Sanitation Department
- Road → Public Works Department
- Street Light → Municipal Lighting Department

---

## Authentication & Security

### JWT Authentication
- Tokens expire after 30 days
- Tokens stored in localStorage on frontend
- Protected routes require valid token

### Password Security
- Passwords hashed using bcrypt (10 salt rounds)
- Original passwords never stored
- Passwords validated on login

### Middleware Protection
```javascript
// Protect routes
router.put('/:id', protect, updateComplaintStatus);

// Authorize specific roles
router.delete('/:id', protect, authorize('admin'), deleteComplaint);
```

---

## Frontend Components

### Pages

1. **Dashboard**: Landing page with features overview
2. **Login**: User authentication
3. **Register**: New user registration
4. **ComplaintForm**: Submit new complaints with AI analysis
5. **ComplaintList**: View all complaints with filters
6. **ComplaintDetail**: View single complaint with update options

### Key Features

**Complaint Form:**
- Real-time validation
- AI analysis button
- Category selection
- Location input

**Complaint List:**
- Filter by category and status
- Search by location
- Status badges
- Priority indicators

**Complaint Detail:**
- Full complaint information
- AI analysis results
- Status update (authenticated users)
- Delete option (authenticated users)

---

## Deployment

### Render Deployment

**Backend:**
1. Create Web Service on Render
2. Connect GitHub repository
3. Set root directory to `backend`
4. Add environment variables
5. Deploy

**Frontend:**
1. Create Static Site on Render
2. Connect GitHub repository
3. Set root directory to `frontend`
4. Set build command: `npm install && npm run build`
5. Set publish directory: `build`
6. Add REACT_APP_API_URL environment variable
7. Deploy

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

---

## Testing

### Test Coverage

- ✅ Authentication (register, login, protected routes)
- ✅ Complaint CRUD operations
- ✅ AI analysis
- ✅ Search and filter
- ✅ Status updates
- ✅ Validation errors
- ✅ Security (password hashing, JWT)

See [TESTING.md](TESTING.md) for detailed test cases.

---

## Code Quality

### Folder Structure
- Organized by feature (controllers, models, routes)
- Separation of concerns
- Reusable components

### Naming Conventions
- camelCase for variables and functions
- PascalCase for components and classes
- Descriptive names

### Documentation
- Inline comments for complex logic
- JSDoc comments for functions
- README files for setup instructions

---

## Future Enhancements

1. **Email Notifications**: Send email updates on status changes
2. **File Uploads**: Allow users to attach images
3. **Admin Dashboard**: Analytics and reporting
4. **Real-time Updates**: WebSocket integration
5. **Mobile App**: React Native application
6. **Multi-language Support**: Internationalization
7. **Advanced AI**: Sentiment analysis, trend detection

---

## License

MIT License

---

## Contributors

- Your Name
- B.Tech 4th Semester
- AI Driven Full Stack Development (AI308B)

---

## Acknowledgments

- OpenAI for AI API
- MongoDB Atlas for database hosting
- Render for deployment platform
- React.js community for excellent documentation

---

## Contact

For questions or support:
- Email: your.email@example.com
- GitHub: https://github.com/yourusername/complaint-management-system

---

**Last Updated**: May 19, 2026
