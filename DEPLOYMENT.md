# Deployment Guide - Render

This guide will help you deploy the AI-Based Smart Complaint Management System on Render.

## Prerequisites

1. GitHub account
2. Render account (https://render.com)
3. MongoDB Atlas account (https://www.mongodb.com/cloud/atlas)

## Step 1: Setup MongoDB Atlas

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Create a database user with username and password
4. Whitelist all IP addresses (0.0.0.0/0) for development
5. Get your connection string (replace <password> with your actual password)

## Step 2: Push Code to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

## Step 3: Deploy Backend on Render

1. Go to https://dashboard.render.com
2. Click "New +" and select "Web Service"
3. Connect your GitHub repository
4. Configure the service:
   - **Name**: complaint-management-backend
   - **Root Directory**: backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

5. Add Environment Variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: A random secret key (e.g., use a password generator)
   - `AI_API_KEY`: Your OpenAI or Gemini API key
   - `NODE_ENV`: production

6. Click "Create Web Service"
7. Wait for deployment to complete
8. Copy your backend URL (e.g., https://complaint-management-backend.onrender.com)

## Step 4: Deploy Frontend on Render

1. Click "New +" and select "Static Site"
2. Connect your GitHub repository
3. Configure the service:
   - **Name**: complaint-management-frontend
   - **Root Directory**: frontend
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: build

4. Add Environment Variable:
   - `REACT_APP_API_URL`: Your backend URL + /api (e.g., https://complaint-management-backend.onrender.com/api)

5. Click "Create Static Site"
6. Wait for deployment to complete
7. Your frontend will be live at the provided URL

## Step 5: Test Your Deployment

1. Visit your frontend URL
2. Register a new account
3. Submit a test complaint
4. Verify AI analysis works
5. Test all features

## Important Notes

### Free Tier Limitations
- Backend services on Render's free tier spin down after 15 minutes of inactivity
- First request after inactivity may take 30-60 seconds
- Consider upgrading to paid tier for production use

### CORS Configuration
The backend is configured to accept requests from any origin. For production, update the CORS settings in `backend/server.js`:

```javascript
app.use(cors({
  origin: 'https://your-frontend-url.onrender.com'
}));
```

### AI API Configuration
- The application uses OpenAI API by default
- You can modify `backend/controllers/aiController.js` to use Google Gemini or other AI services
- Make sure to add your API key in environment variables

## Troubleshooting

### Backend Issues
- Check logs in Render dashboard
- Verify environment variables are set correctly
- Ensure MongoDB connection string is correct

### Frontend Issues
- Verify REACT_APP_API_URL is set correctly
- Check browser console for errors
- Ensure backend is running and accessible

### Database Issues
- Verify MongoDB Atlas cluster is running
- Check IP whitelist settings
- Verify database user credentials

## Testing Endpoints

Use Postman or Thunder Client to test API endpoints:

### Register User
```
POST https://your-backend-url.onrender.com/api/auth/register
Body: {
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

### Login
```
POST https://your-backend-url.onrender.com/api/auth/login
Body: {
  "email": "test@example.com",
  "password": "password123"
}
```

### Add Complaint
```
POST https://your-backend-url.onrender.com/api/complaints
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "title": "Water Leakage",
  "description": "Water pipeline damaged",
  "category": "Water Supply",
  "location": "Ghaziabad"
}
```

### Get All Complaints
```
GET https://your-backend-url.onrender.com/api/complaints
```

### AI Analysis
```
POST https://your-backend-url.onrender.com/api/ai/analyze
Body: {
  "title": "Water Leakage",
  "description": "Water pipeline damaged",
  "category": "Water Supply"
}
```

## Submission Checklist

- [ ] Backend deployed on Render
- [ ] Frontend deployed on Render
- [ ] MongoDB Atlas configured
- [ ] All environment variables set
- [ ] Test user registration
- [ ] Test complaint submission
- [ ] Test AI analysis
- [ ] Test complaint tracking
- [ ] Screenshots taken for documentation
- [ ] GitHub repository link ready
- [ ] Live URLs documented

## Support

For issues or questions:
- Check Render documentation: https://render.com/docs
- MongoDB Atlas documentation: https://docs.atlas.mongodb.com
- OpenAI API documentation: https://platform.openai.com/docs
