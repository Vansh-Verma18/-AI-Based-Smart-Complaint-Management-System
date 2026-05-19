# Useful Commands Reference

Quick reference for all commands needed for the project.

## Initial Setup

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env file with your configuration
npm start
```

### Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env file with your configuration
npm start
```

## Git Commands

### Initialize Repository
```bash
git init
git add .
git commit -m "Initial commit: AI-Based Smart Complaint Management System"
```

### Create GitHub Repository
```bash
# After creating repo on GitHub
git remote add origin https://github.com/yourusername/complaint-management.git
git branch -M main
git push -u origin main
```

### Regular Commits
```bash
git add .
git commit -m "Add: Complaint registration feature"
git push
```

### Commit Message Examples
```bash
git commit -m "Add: User authentication with JWT"
git commit -m "Add: AI analysis integration"
git commit -m "Add: Complaint CRUD operations"
git commit -m "Add: Frontend complaint form"
git commit -m "Add: Search and filter functionality"
git commit -m "Fix: Email validation issue"
git commit -m "Update: README with deployment instructions"
git commit -m "Deploy: Configure for Render deployment"
```

## NPM Commands

### Backend
```bash
# Install all dependencies
npm install

# Install specific packages
npm install express mongoose dotenv cors bcryptjs jsonwebtoken axios express-validator

# Install dev dependencies
npm install --save-dev nodemon

# Start server
npm start

# Start with nodemon (development)
npm run dev
```

### Frontend
```bash
# Install all dependencies
npm install

# Install specific packages
npm install react react-dom react-router-dom axios

# Start development server
npm start

# Build for production
npm run build

# Test the build
npm test
```

## MongoDB Commands

### Local MongoDB
```bash
# Start MongoDB service (Windows)
net start MongoDB

# Start MongoDB service (Mac/Linux)
sudo systemctl start mongod

# Connect to MongoDB shell
mongo

# Show databases
show dbs

# Use database
use complaints

# Show collections
show collections

# Find all documents
db.complaints.find()

# Find with filter
db.complaints.find({status: "Pending"})

# Count documents
db.complaints.countDocuments()

# Drop collection
db.complaints.drop()
```

### MongoDB Atlas
```bash
# Connection string format
mongodb+srv://username:password@cluster.mongodb.net/complaints?retryWrites=true&w=majority
```

## Testing with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Add Complaint
```bash
curl -X POST http://localhost:5000/api/complaints \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","title":"Water Leakage","description":"Water pipeline damaged","category":"Water Supply","location":"Ghaziabad"}'
```

### Get All Complaints
```bash
curl http://localhost:5000/api/complaints
```

### Update Complaint Status
```bash
curl -X PUT http://localhost:5000/api/complaints/COMPLAINT_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"status":"In Progress"}'
```

### Search by Location
```bash
curl http://localhost:5000/api/complaints/search?location=Ghaziabad
```

### AI Analysis
```bash
curl -X POST http://localhost:5000/api/ai/analyze \
  -H "Content-Type: application/json" \
  -d '{"title":"Water Leakage","description":"Urgent water pipeline burst","category":"Water Supply"}'
```

## Deployment Commands

### Render Backend Deployment
```bash
# Build command (in Render dashboard)
npm install

# Start command (in Render dashboard)
npm start
```

### Render Frontend Deployment
```bash
# Build command (in Render dashboard)
npm install && npm run build

# Publish directory (in Render dashboard)
build
```

## Environment Variables

### Backend .env
```bash
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/complaints
JWT_SECRET=your_super_secret_jwt_key_here_use_random_string
AI_API_KEY=sk-your-openai-api-key-here
PORT=5000
NODE_ENV=production
```

### Frontend .env
```bash
REACT_APP_API_URL=https://your-backend-url.onrender.com/api
```

## Troubleshooting Commands

### Check Node Version
```bash
node --version
npm --version
```

### Clear npm Cache
```bash
npm cache clean --force
```

### Remove node_modules and Reinstall
```bash
# Windows
rmdir /s /q node_modules
del package-lock.json
npm install

# Mac/Linux
rm -rf node_modules
rm package-lock.json
npm install
```

### Check Port Usage
```bash
# Windows
netstat -ano | findstr :5000
netstat -ano | findstr :3000

# Mac/Linux
lsof -i :5000
lsof -i :3000
```

### Kill Process on Port
```bash
# Windows
taskkill /PID <PID> /F

# Mac/Linux
kill -9 <PID>
```

## Development Workflow

### Daily Development
```bash
# 1. Start backend
cd backend
npm start

# 2. Start frontend (new terminal)
cd frontend
npm start

# 3. Make changes and test

# 4. Commit changes
git add .
git commit -m "Description of changes"
git push
```

### Before Submission
```bash
# 1. Test everything locally
npm start  # in both backend and frontend

# 2. Build frontend
cd frontend
npm run build

# 3. Commit all changes
git add .
git commit -m "Final submission: Complete project"
git push

# 4. Deploy to Render
# Follow deployment guide

# 5. Test live URLs
# Test all endpoints on deployed version
```

## Useful Shortcuts

### VS Code
```
Ctrl + ` : Open terminal
Ctrl + B : Toggle sidebar
Ctrl + P : Quick file open
Ctrl + Shift + P : Command palette
Ctrl + / : Toggle comment
Ctrl + S : Save file
```

### Terminal
```
Ctrl + C : Stop running process
Ctrl + L : Clear terminal
Tab : Auto-complete
↑ : Previous command
```

## Package.json Scripts

### Backend package.json
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

### Frontend package.json
```json
{
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  }
}
```

## Quick Reference

### Start Everything
```bash
# Terminal 1 - Backend
cd backend && npm start

# Terminal 2 - Frontend
cd frontend && npm start
```

### Stop Everything
```bash
# Press Ctrl + C in each terminal
```

### Fresh Install
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

## API Testing with Postman

### Import Collection
1. Open Postman
2. Click Import
3. Create new collection: "Complaint Management API"
4. Add requests for each endpoint

### Environment Variables in Postman
```
BASE_URL: http://localhost:5000/api
TOKEN: (set after login)
```

### Test Sequence
1. Register User
2. Login User (save token)
3. Add Complaint
4. Get All Complaints
5. Update Complaint Status (use token)
6. Search by Location
7. AI Analysis
8. Delete Complaint (use token)

---

## Need More Help?

- Check error messages in terminal
- Review logs in browser console (F12)
- Verify environment variables
- Check MongoDB connection
- Ensure all dependencies are installed
- Review documentation files

---

**Pro Tip**: Keep this file open while developing for quick command reference!
