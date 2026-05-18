# 🚀 START YOUR APPLICATION NOW

## ✅ STEP 1: Verify MongoDB Atlas Connection

Your `.env` file is now configured to use MongoDB Atlas:
```
MONGODB_URI=mongodb+srv://civicadmin:Civic%402026@cluster0.vq0lete.mongodb.net/civic-portal?retryWrites=true&w=majority
```

## ✅ STEP 2: Verify IP Whitelist in MongoDB Atlas

1. Go to: https://cloud.mongodb.com/
2. Login with: bindushree448@gmail.com
3. Click on "Network Access" (left sidebar)
4. Make sure you see: `0.0.0.0/0` with a GREEN dot (Active)
5. If it shows YELLOW or RED, click "Edit" and make it Active

## ✅ STEP 3: Start the Server

Open terminal and run:
```bash
npm run dev
```

You should see:
```
✅ Server running on port 3000
✅ MongoDB Connected: cluster0-shard-00-00.vq0lete.mongodb.net
```

## ✅ STEP 4: Seed Test Accounts

Open a NEW terminal (keep the server running) and run:
```bash
node config/seeder.js
```

This will create 3 test accounts:
- Admin: admin@civic.com / admin123
- Worker: worker@civic.com / worker123
- Citizen: citizen@civic.com / citizen123

## ✅ STEP 5: Open the Application

Open your browser and go to:
```
http://localhost:3000
```

## ✅ STEP 6: Test Login

1. Click "Login" button
2. Enter: admin@civic.com
3. Password: admin123
4. Click "Login"

You should be redirected to the home page with a success message!

## 🔥 TROUBLESHOOTING

### If MongoDB connection fails:

1. Check your internet connection
2. Verify IP whitelist is Active (green dot)
3. Try this command to test connection:
```bash
node -e "const mongoose = require('mongoose'); mongoose.connect('mongodb+srv://civicadmin:Civic%402026@cluster0.vq0lete.mongodb.net/civic-portal').then(() => console.log('✅ Connected!')).catch(err => console.log('❌ Error:', err.message));"
```

### If you see "Port 3000 already in use":

```bash
# Kill the process using port 3000
netstat -ano | findstr :3000
# Note the PID (last number)
taskkill /PID <PID> /F
```

### If registration/login doesn't work:

1. Open browser console (F12)
2. Check for errors
3. Make sure MongoDB is connected (check terminal)
4. Run seeder again: `node config/seeder.js`

## 📱 ALL FEATURES AVAILABLE:

✅ User Registration (with phone number)
✅ Login (email or phone)
✅ Submit Complaint (with image upload)
✅ Track Complaint (by ID)
✅ Admin Dashboard
✅ Voice Recording
✅ AI Chatbot
✅ Automatic Office Routing
✅ Map Integration
✅ Duplicate Detection
✅ Priority Calculation

## 🎯 NEXT STEPS:

1. Start server: `npm run dev`
2. Seed data: `node config/seeder.js`
3. Open: http://localhost:3000
4. Login with: admin@civic.com / admin123
5. Test all features!

---

**Need help?** Check the terminal for error messages and make sure MongoDB Atlas shows "Connected"!
