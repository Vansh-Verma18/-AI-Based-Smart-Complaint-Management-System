# Setup Instructions - IMPORTANT!

## ⚠️ MongoDB Configuration Required

Your backend server is running on **port 3001** but cannot connect to MongoDB.

### Fix MongoDB Connection:

1. Open the file: `backend/.env`

2. Find this line:
   ```
   MONGODB_URI=mongodb+srv://vanshverma531:<db_password>@cluster0.qyvavkx.mongodb.net/?appName=Cluster0
   ```

3. Replace `<db_password>` with your actual MongoDB Atlas password

4. The line should look like:
   ```
   MONGODB_URI=mongodb+srv://vanshverma531:YOUR_ACTUAL_PASSWORD@cluster0.qyvavkx.mongodb.net/?appName=Cluster0
   ```

### Alternative: Use Local MongoDB

If you don't have MongoDB Atlas password, you can use local MongoDB:

1. Install MongoDB locally (if not installed)
2. Start MongoDB service
3. Change the MONGODB_URI in `backend/.env` to:
   ```
   MONGODB_URI=mongodb://localhost:27017/complaints
   ```

## Current Status:

✅ Backend server: Running on port 3001
❌ MongoDB: Authentication failed (need to fix password)
⏳ Frontend: Not started yet

## Next Steps:

1. **Fix MongoDB connection** (see above)
2. **Restart backend server** after fixing
3. **Start frontend server**

## Commands to Run:

### After fixing MongoDB:

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

## Test the Application:

Once both servers are running:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001/api
- Test endpoint: http://localhost:3001/

## Your API Keys:

✅ OpenAI API Key: Already configured
✅ JWT Secret: Already configured
⚠️ MongoDB: Needs password update

---

**Need Help?**
- Check MongoDB Atlas dashboard for your password
- Or reset password in MongoDB Atlas
- Or use local MongoDB instead
