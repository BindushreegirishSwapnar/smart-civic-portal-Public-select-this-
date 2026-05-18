# 📥 MongoDB Installation Guide (After Download Completes)

## ✅ Current Status
- ✅ MongoDB is downloading: `mongodb-windows-x86_64-8.2.5-signed.msi`
- ⏳ Waiting for download to complete (757 MB)
- ✅ Application code is 100% ready
- ✅ All features are implemented

---

## 🚀 What to Do After Download Completes

### Step 1: Install MongoDB (5 minutes)

1. **Go to your Downloads folder**
   - Open File Explorer
   - Click "Downloads" in the left sidebar
   - Find: `mongodb-windows-x86_64-8.2.5-signed.msi`

2. **Double-click the file to start installation**

3. **Installation Wizard:**
   - Click "Next"
   - Accept License Agreement → Click "Next"
   - Choose "Complete" installation → Click "Next"
   - **IMPORTANT:** Check ✅ "Install MongoDB as a Service"
   - **IMPORTANT:** Keep "Run service as Network Service user" selected
   - Click "Next"
   - **OPTIONAL:** Uncheck "Install MongoDB Compass" (we don't need it now)
   - Click "Next"
   - Click "Install"
   - Wait 5-10 minutes for installation
   - Click "Finish"

### Step 2: Verify MongoDB is Running (1 minute)

Open PowerShell or Command Prompt and run:

```bash
Get-Service MongoDB
```

You should see:
```
Status   Name               DisplayName
------   ----               -----------
Running  MongoDB            MongoDB Server
```

If it says "Stopped", start it:
```bash
net start MongoDB
```

### Step 3: Update .env File (1 minute)

The `.env` file is already open in your editor. Change this line:

**FROM:**
```
MONGODB_URI=mongodb+srv://civicadmin:Civic%402026@cluster0.vq0lete.mongodb.net/civic-portal?retryWrites=true&w=majority
```

**TO:**
```
MONGODB_URI=mongodb://localhost:27017/civic-portal
```

Save the file (Ctrl+S).

### Step 4: Test MongoDB Connection (1 minute)

In your terminal, run:
```bash
node test-connection.js
```

You should see:
```
✅ SUCCESS! MongoDB Connected!
📊 Database: civic-portal
🌐 Host: localhost
```

### Step 5: Create Test Accounts (1 minute)

Run:
```bash
node config/seeder.js
```

You should see:
```
✅ Test users created successfully!
📊 Total users: 3

🔐 Login Credentials:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Admin:   admin@civic.com / admin123
Worker:  worker@civic.com / worker123
Citizen: citizen@civic.com / citizen123
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### Step 6: Start Your Application (1 minute)

Run:
```bash
npm run dev
```

You should see:
```
✅ Server running on port 3000
✅ MongoDB Connected: localhost
📊 Database: civic-portal
```

### Step 7: Open in Browser

Open your browser and go to:
```
http://localhost:3000
```

### Step 8: Login and Test

1. Click "Login" button
2. Enter:
   - Email: `admin@civic.com`
   - Password: `admin123`
3. Click "Login"
4. You should be redirected to the admin dashboard!

---

## 🎉 Success Checklist

After completing all steps, verify:

- [ ] MongoDB service is running
- [ ] `node test-connection.js` shows success
- [ ] `node config/seeder.js` created 3 users
- [ ] `npm run dev` shows server running
- [ ] Browser opens http://localhost:3000
- [ ] Homepage loads correctly
- [ ] Login works with admin@civic.com / admin123
- [ ] Can submit a complaint
- [ ] Can track a complaint
- [ ] Admin dashboard shows data
- [ ] Chatbot appears in bottom-right corner

---

## 🆘 Troubleshooting

### "MongoDB service not found"
```
→ Installation didn't complete properly
→ Try running the installer again
→ Make sure to check "Install as Service"
```

### "Port 3000 already in use"
```bash
netstat -ano | findstr :3000
# Note the PID (last number)
taskkill /PID <PID> /F
```

### "Cannot connect to MongoDB"
```bash
# Check if service is running
Get-Service MongoDB

# If stopped, start it
net start MongoDB

# Test again
node test-connection.js
```

### "Seeder fails"
```
→ Make sure MongoDB is connected first
→ Run: node test-connection.js
→ Should show success before running seeder
```

---

## ⏱️ Total Time After Download

- Install MongoDB: 5-10 minutes
- Verify & Configure: 2 minutes
- Test & Seed: 2 minutes
- Start & Test: 1 minute

**Total: ~15 minutes from download complete to working application!**

---

## 📝 Quick Command Reference

```bash
# Check MongoDB service
Get-Service MongoDB

# Start MongoDB service
net start MongoDB

# Stop MongoDB service (if needed)
net stop MongoDB

# Test connection
node test-connection.js

# Create test accounts
node config/seeder.js

# Start development server
npm run dev

# Kill process on port 3000 (if needed)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

## 🎯 What Happens Next

Once MongoDB is installed and running:

1. ✅ Registration will work
2. ✅ Login will work (email or phone)
3. ✅ Complaints will be saved to database
4. ✅ Tracking will show real data
5. ✅ Admin dashboard will display statistics
6. ✅ All features will be fully functional

---

## 💡 Tips

- Keep the terminal open while server is running
- Use Ctrl+C to stop the server
- Use Incognito mode if you see cached pages
- Check browser console (F12) if something doesn't work
- MongoDB service runs automatically on Windows startup

---

**Your application is ready and waiting!**
**Just install MongoDB and follow these steps!** 🚀

---

## 📞 After Everything Works

Once your application is running:

1. **Test all features:**
   - Register a new user
   - Login with different accounts
   - Submit complaints with images
   - Track complaints by ID
   - Use admin dashboard
   - Try the chatbot
   - Test voice recording

2. **Customize:**
   - Update office locations in `utils/officeRouter.js`
   - Change colors in CSS files
   - Add your logo to homepage
   - Configure email in `.env`

3. **Show off your project:**
   - Take screenshots
   - Record a demo video
   - Share with your team
   - Deploy to cloud (Heroku/Railway)

---

**Bookmark this page and come back after MongoDB download completes!** 📌
