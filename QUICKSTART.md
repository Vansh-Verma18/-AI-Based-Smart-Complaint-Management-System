# Quick Start Guide

Get the AI-Based Smart Complaint Management System running in 5 minutes!

## Prerequisites

- Node.js installed (v14+)
- MongoDB installed locally OR MongoDB Atlas account
- OpenAI API key (or use fallback rule-based system)

## Step 1: Clone or Download

```bash
# If using Git
git clone <your-repo-url>
cd complaint-management-system

# Or download and extract the ZIP file
```

## Step 2: Backend Setup (2 minutes)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
# Copy .env.example to .env and fill in:
# - MONGODB_URI (your MongoDB connection string)
# - JWT_SECRET (any random string)
# - AI_API_KEY (your OpenAI key, optional)
# - PORT=5000

# Start backend server
npm start
```

✅ Backend running at http://localhost:5000

## Step 3: Frontend Setup (2 minutes)

Open a new terminal:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file
# Copy .env.example to .env
# Set REACT_APP_API_URL=http://localhost:5000/api

# Start frontend
npm start
```

✅ Frontend running at http://localhost:3000

## Step 4: Test the Application (1 minute)

1. Open http://localhost:3000 in your browser
2. Click "Register" and create an account
3. Click "Submit Complaint" and fill the form
4. Click "🤖 AI Analysis" to see AI features
5. Submit the complaint
6. View all complaints in "Complaints" page

## Quick Test with Postman

### Register User
```
POST http://localhost:5000/api/auth/register
Body (JSON):
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

### Add Complaint
```
POST http://localhost:5000/api/complaints
Body (JSON):
{
  "name": "John Doe",
  "email": "john@example.com",
  "title": "Water Leakage",
  "description": "Water pipeline damaged near market",
  "category": "Water Supply",
  "location": "Ghaziabad"
}
```

### Get All Complaints
```
GET http://localhost:5000/api/complaints
```

## Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify .env file exists and has correct values
- Check if port 5000 is available

### Frontend won't start
- Check if backend is running first
- Verify .env file has correct API URL
- Check if port 3000 is available

### AI Analysis not working
- Check if AI_API_KEY is set in backend .env
- System will use fallback rule-based analysis if API fails
- Check backend console for error messages

## Default Credentials

After registration, you can login with your created credentials.

## Next Steps

1. Read [PROJECT_DOCUMENTATION.md](PROJECT_DOCUMENTATION.md) for detailed information
2. Read [TESTING.md](TESTING.md) for test cases
3. Read [DEPLOYMENT.md](DEPLOYMENT.md) for deployment instructions

## Need Help?

- Check the console for error messages
- Verify all environment variables are set
- Ensure MongoDB is running and accessible
- Check if all dependencies are installed

## Features to Try

✅ Register and login
✅ Submit a complaint
✅ Use AI analysis
✅ View all complaints
✅ Filter by category/status
✅ Search by location
✅ Update complaint status (when logged in)
✅ View complaint details

Enjoy building with the Complaint Management System! 🚀
