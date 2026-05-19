# AI-Based Smart Complaint Management System

A full-stack MERN application that allows users to register and track complaints online with AI-powered analysis for priority detection, department recommendation, and automated responses.

## Features

- **Complaint Registration**: Submit complaints with detailed information
- **Complaint Tracking**: View, filter, and search complaints
- **AI-Based Analysis**: 
  - Automatic priority detection
  - Department recommendation
  - Complaint summarization
  - Auto-generated responses
- **Secure Authentication**: JWT-based authentication with bcrypt password hashing
- **RESTful API**: Complete backend API with Express.js
- **MongoDB Database**: Persistent data storage
- **Deployed on Render**: Live production deployment

## Tech Stack

- **Frontend**: React.js
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT, bcrypt
- **AI Integration**: OpenAI API / Gemini API

## Project Structure

```
complaint-management-system/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── App.js
└── README.md
```

## Installation

### Backend Setup
```bash
cd backend
npm install
npm start
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## API Endpoints

- `POST /api/complaints` - Add new complaint
- `GET /api/complaints` - Get all complaints
- `PUT /api/complaints/:id` - Update complaint status
- `GET /api/complaints/search?location=` - Search by location
- `POST /api/ai/analyze` - AI complaint analysis
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

## Environment Variables

Create `.env` file in backend directory:
```
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
AI_API_KEY=your_ai_api_key
PORT=5000
```

## Deployment

Deployed on Render:
- Frontend URL: [Your Frontend URL]
- Backend API URL: [Your Backend URL]

## License

MIT
