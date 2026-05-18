# 💾 DATABASE CONNECTION - STEP BY STEP

## 🎯 Choose Your Method

### **Method 1: MongoDB Atlas (Cloud) - RECOMMENDED** ⭐
- ✅ Free forever
- ✅ No installation needed
- ✅ 5 minutes setup
- ✅ Works from anywhere
- ✅ Automatic backups

### **Method 2: Local MongoDB**
- ✅ Faster performance
- ✅ Works offline
- ✅ Full control
- ❌ Requires installation

---

## 🌐 METHOD 1: MongoDB Atlas (Cloud) - EASIEST

### Step 1: Create Account (2 minutes)

1. Go to: **https://www.mongodb.com/cloud/atlas/register**
2. Sign up with:
   - Email
   - Or Google account
   - Or GitHub account

### Step 2: Create Free Cluster (2 minutes)

1. After login, click **"Build a Database"**
2. Choose **"M0 FREE"** tier
3. Select:
   - **Provider:** AWS (or any)
   - **Region:** Choose closest to you
   - **Cluster Name:** Leave default or name it "civic-portal"
4. Click **"Create"**
5. Wait 1-3 minutes for cluster creation

### Step 3: Create Database User (1 minute)

1. Click **"Database Access"** (left sidebar)
2. Click **"Add New Database User"**
3. Fill in:
   - **Username:** `civicadmin`
   - **Password:** Click "Autogenerate Secure Password" (SAVE THIS!)
   - Or create your own: `Civic@2026`
4. **User Privileges:** Select "Read and write to any database"
5. Click **"Add User"**

### Step 4: Whitelist IP Address (1 minute)

1. Click **"Network Access"** (left sidebar)
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for development)
   - This adds `0.0.0.0/0`
4. Click **"Confirm"**
5. Wait for status to become "Active" (30 seconds)

### Step 5: Get Connection String (1 minute)

1. Click **"Database"** (left sidebar)
2. Click **"Connect"** button on your cluster
3. Choose **"Connect your application"**
4. **Driver:** Node.js
5. **Version:** 4.1 or later
6. Copy the connection string:
   ```
   mongodb+srv://civicadmin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 6: Update Your .env File

1. Open your `.env` file
2. Replace the MongoDB URI:

```env
# Replace this line:
MONGODB_URI=mongodb://localhost:27017/civic-portal

# With your Atlas connection string:
MONGODB_URI=mongodb+srv://civicadmin:Civic@2026@cluster0.xxxxx.mongodb.net/civic-portal?retryWrites=true&w=majority
```

**IMPORTANT:** 
- Replace `<password>` with your actual password
- Replace `cluster0.xxxxx` with your actual cluster address
- Add `/civic-portal` before the `?` to specify database name

### Step 7: Test Connection

1. Save the `.env` file
2. Restart your server:
   ```bash
   node server.js
   ```
3. You should see:
   ```
   ✅ MongoDB Connected
   ✅ Server running in development mode on port 3000
   ```

### Step 8: Seed Test Data (Optional)

```bash
node config/seeder.js
```

This creates test accounts:
- Admin: admin@civic.com / admin123
- Worker: worker@civic.com / worker123
- Citizen: citizen@civic.com / citizen123

---

## 💻 METHOD 2: Local MongoDB Installation

### For Windows:

#### Step 1: Download MongoDB

1. Go to: **https://www.mongodb.com/try/download/community**
2. Select:
   - **Version:** Latest (7.0+)
   - **Platform:** Windows
   - **Package:** MSI
3. Click **"Download"**

#### Step 2: Install MongoDB

1. Run the downloaded `.msi` file
2. Choose **"Complete"** installation
3. **Important:** Check "Install MongoDB as a Service"
4. **Important:** Check "Install MongoDB Compass" (GUI tool)
5. Click "Next" and "Install"
6. Wait for installation (5-10 minutes)

#### Step 3: Verify Installation

Open Command Prompt and run:
```bash
mongod --version
```

Should show MongoDB version.

#### Step 4: Start MongoDB Service

```bash
net start MongoDB
```

If you see "The MongoDB service was started successfully", it's working!

#### Step 5: Verify Connection

```bash
mongosh
```

You should see MongoDB shell. Type `exit` to quit.

#### Step 6: Update .env (if needed)

Your `.env` should have:
```env
MONGODB_URI=mongodb://localhost:27017/civic-portal
```

This is already set by default!

#### Step 7: Start Your Server

```bash
node server.js
```

Should see:
```
✅ MongoDB Connected
✅ Server running in development mode on port 3000
```

#### Step 8: Seed Test Data

```bash
node config/seeder.js
```

---

## 🧪 VERIFY DATABASE CONNECTION

### Test 1: Check Server Logs

When you start the server, you should see:
```
✅ MongoDB Connected
✅ Server running in development mode on port 3000
🌐 Open: http://localhost:3000
```

### Test 2: Register a User

1. Go to: http://localhost:3000/register.html
2. Fill in:
   - Name: Test User
   - Email: test@example.com
   - Password: test123
3. Click "Create Account"
4. Should redirect to login page

### Test 3: Login

1. Go to: http://localhost:3000/login.html
2. Use test account or seeded account:
   - Email: admin@civic.com
   - Password: admin123
3. Click "Login"
4. Should redirect to admin dashboard

### Test 4: Submit Complaint

1. Login as any user
2. Go to "Submit Complaint"
3. Fill in details
4. Submit
5. Should get complaint ID

### Test 5: View in Database

**Using MongoDB Compass (GUI):**
1. Open MongoDB Compass
2. Connect to: `mongodb://localhost:27017`
3. Select database: `civic-portal`
4. View collections: `users`, `complaints`

**Using mongosh (CLI):**
```bash
mongosh
use civic-portal
db.users.find()
db.complaints.find()
```

---

## 🔧 TROUBLESHOOTING

### Issue: "MongoDB service not found"

**Solution:**
MongoDB wasn't installed as a service. Either:
1. Reinstall and check "Install as Service"
2. Or use MongoDB Atlas (cloud)

### Issue: "Authentication failed"

**Solution for Atlas:**
1. Check username and password are correct
2. Ensure password doesn't have special characters that need encoding
3. Try resetting database user password

### Issue: "IP not whitelisted"

**Solution:**
1. Go to Network Access in Atlas
2. Add IP: 0.0.0.0/0 (allow all)
3. Wait for status to become "Active"

### Issue: "Connection timeout"

**Solution:**
1. Check internet connection
2. Verify connection string is correct
3. Ensure firewall isn't blocking MongoDB

### Issue: "Database not found"

**Solution:**
MongoDB creates database automatically on first write. Just use the app and it will be created.

---

## 📊 DATABASE STRUCTURE

### Collections Created:

**1. users**
- _id (ObjectId)
- name (String)
- email (String, unique)
- password (String, hashed)
- role (String: citizen/admin/worker)
- createdAt (Date)

**2. complaints**
- _id (ObjectId)
- complaintId (String, unique)
- userId (ObjectId, ref: User)
- category (String)
- title (String)
- description (String)
- location (Object)
- images (Array)
- status (String)
- priority (String)
- assignedTo (ObjectId, ref: User)
- assignedOffice (String)
- officeDetails (Object)
- timeline (Array)
- createdAt (Date)

---

## ✅ QUICK START CHECKLIST

### MongoDB Atlas (Cloud):
- [ ] Create Atlas account
- [ ] Create free cluster
- [ ] Create database user
- [ ] Whitelist IP (0.0.0.0/0)
- [ ] Copy connection string
- [ ] Update .env file
- [ ] Restart server
- [ ] Test registration

### Local MongoDB:
- [ ] Download MongoDB
- [ ] Install as service
- [ ] Start MongoDB service
- [ ] Verify with mongosh
- [ ] Start server
- [ ] Test registration

---

## 🎯 RECOMMENDED: Use MongoDB Atlas

**Why?**
- ✅ No installation hassle
- ✅ Works immediately
- ✅ Free forever (512MB)
- ✅ Automatic backups
- ✅ Professional setup
- ✅ Perfect for hackathons/demos

**Setup Time:** 5 minutes
**Cost:** FREE

---

## 📞 NEED HELP?

If you're stuck:
1. Check server console for error messages
2. Verify .env file has correct connection string
3. Ensure MongoDB service is running (local) or IP is whitelisted (Atlas)
4. Try the test accounts after seeding data

---

## 🎉 SUCCESS!

Once connected, you'll have:
- ✅ Full user authentication
- ✅ Complaint submission working
- ✅ Tracking system active
- ✅ Admin dashboard functional
- ✅ All features operational

**Your Smart Civic Portal is now FULLY FUNCTIONAL!** 🚀
