# 🔥 FIX DATABASE CONNECTION NOW

## ❌ Current Issue

MongoDB Atlas connection is failing with error:
```
querySrv ECONNREFUSED _mongodb._tcp.cluster0.vq0lete.mongodb.net
```

This means either:
1. Internet connection issue
2. MongoDB Atlas cluster is paused/deleted
3. DNS resolution problem
4. Firewall blocking connection

## ✅ SOLUTION 1: Fix MongoDB Atlas (RECOMMENDED)

### Step 1: Check Cluster Status
1. Go to: https://cloud.mongodb.com/
2. Login with: bindushree448@gmail.com
3. Check if cluster "cluster0" is showing
4. If cluster shows "PAUSED" → Click "Resume"
5. If cluster is deleted → Create new cluster (see below)

### Step 2: Create New Cluster (if needed)
1. Click "Build a Database"
2. Choose "FREE" (M0 Sandbox)
3. Select cloud provider: AWS
4. Region: Choose closest to you
5. Cluster Name: cluster0
6. Click "Create"

### Step 3: Create Database User
1. Click "Database Access" (left sidebar)
2. Click "Add New Database User"
3. Username: `civicadmin`
4. Password: `Civic@2026`
5. Database User Privileges: "Read and write to any database"
6. Click "Add User"

### Step 4: Whitelist IP Address
1. Click "Network Access" (left sidebar)
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere"
4. This adds: `0.0.0.0/0`
5. Make sure it shows GREEN dot (Active)
6. Click "Confirm"

### Step 5: Get Connection String
1. Click "Database" (left sidebar)
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string
5. It should look like:
```
mongodb+srv://civicadmin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

### Step 6: Update .env File
Replace the MONGODB_URI in `.env` with your new connection string:
```
MONGODB_URI=mongodb+srv://civicadmin:Civic%402026@cluster0.XXXXX.mongodb.net/civic-portal?retryWrites=true&w=majority
```

**Important:** Replace `XXXXX` with your actual cluster ID and replace `<password>` with `Civic%402026`

### Step 7: Test Connection
```bash
node test-connection.js
```

---

## ✅ SOLUTION 2: Use MongoDB Compass (Local GUI)

### Step 1: Download MongoDB Compass
1. Go to: https://www.mongodb.com/try/download/compass
2. Download and install MongoDB Compass
3. Open MongoDB Compass

### Step 2: Connect to Atlas
1. Paste your connection string:
```
mongodb+srv://civicadmin:Civic@2026@cluster0.vq0lete.mongodb.net/
```
2. Click "Connect"
3. If it connects → Your Atlas is working, issue is with Node.js
4. If it fails → Atlas cluster has issues

---

## ✅ SOLUTION 3: Install Local MongoDB

### Step 1: Download MongoDB Community Server
1. Go to: https://www.mongodb.com/try/download/community
2. Version: 7.0 or latest
3. Platform: Windows
4. Package: MSI
5. Click "Download"

### Step 2: Install MongoDB
1. Run the downloaded .msi file
2. Choose "Complete" installation
3. Check "Install MongoDB as a Service"
4. Check "Install MongoDB Compass" (optional)
5. Click "Install"

### Step 3: Verify Installation
```bash
# Check if MongoDB service is running
Get-Service MongoDB

# Or check if mongod is running
Get-Process mongod
```

### Step 4: Start MongoDB Service
```bash
net start MongoDB
```

### Step 5: Update .env File
Change MONGODB_URI to local:
```
MONGODB_URI=mongodb://localhost:27017/civic-portal
```

### Step 6: Test Connection
```bash
node test-connection.js
```

---

## ✅ SOLUTION 4: Use Alternative Free Cloud Database

### Option A: MongoDB Atlas (Different Region)
Try creating cluster in different region:
- Singapore
- Mumbai
- Frankfurt

### Option B: Railway.app (Free MongoDB)
1. Go to: https://railway.app/
2. Sign up with GitHub
3. New Project → Add MongoDB
4. Copy connection string
5. Update .env

### Option C: Clever Cloud (Free MongoDB)
1. Go to: https://www.clever-cloud.com/
2. Sign up
3. Create MongoDB addon
4. Copy connection string
5. Update .env

---

## 🔍 QUICK DIAGNOSIS

Run these commands to diagnose:

### Test Internet Connection
```bash
ping google.com
```

### Test DNS Resolution
```bash
nslookup cluster0.vq0lete.mongodb.net
```

### Test MongoDB Atlas Directly
```bash
curl https://cloud.mongodb.com/
```

### Check Firewall
```bash
# Check if port 27017 is blocked
Test-NetConnection -ComputerName cluster0.vq0lete.mongodb.net -Port 27017
```

---

## 🎯 FASTEST SOLUTION (5 Minutes)

1. **Check Internet:** Open browser → Go to google.com
2. **Check Atlas:** Go to https://cloud.mongodb.com/ → Login → See if cluster exists
3. **If cluster exists:** Check Network Access → Make sure 0.0.0.0/0 is Active (green)
4. **If cluster doesn't exist:** Create new cluster (follow Solution 1)
5. **Update .env:** Use new connection string
6. **Test:** Run `node test-connection.js`

---

## 📞 Still Not Working?

### Option 1: Use Local MongoDB
- Fastest for development
- No internet required
- Follow Solution 3

### Option 2: Check with Different Network
- Try mobile hotspot
- Try different WiFi
- Corporate networks often block MongoDB ports

### Option 3: Use MongoDB Compass
- Visual tool to test connection
- Easier to debug
- Follow Solution 2

---

## ✅ After Database is Connected

Once you see "✅ MongoDB Connected", run:

```bash
# Seed test accounts
node config/seeder.js

# Start server
npm run dev

# Open browser
http://localhost:3000

# Login with
Email: admin@civic.com
Password: admin123
```

---

**Choose the solution that works best for you and let's get your application running!** 🚀
