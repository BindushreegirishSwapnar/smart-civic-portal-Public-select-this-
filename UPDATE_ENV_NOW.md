# 🔧 UPDATE YOUR .ENV FILE NOW

## 📝 Instructions

After getting your MongoDB Atlas connection string, follow these steps:

### Step 1: Open Your .env File

The file is in your project root: `.env`

### Step 2: Find This Line

```env
MONGODB_URI=mongodb://localhost:27017/civic_complaint_system
```

### Step 3: Replace With Your Atlas Connection String

Replace the entire line with your connection string from Atlas:

```env
MONGODB_URI=mongodb+srv://civicadmin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/civic-portal?retryWrites=true&w=majority
```

### ⚠️ IMPORTANT CHANGES:

1. **Replace `<password>`** with your actual password
2. **Add `/civic-portal`** before the `?` to specify database name
3. **Keep everything else the same**

### Example:

**If your password is:** `Civic@2026`
**And your cluster is:** `cluster0.abc123.mongodb.net`

**Your line should be:**
```env
MONGODB_URI=mongodb+srv://civicadmin:Civic@2026@cluster0.abc123.mongodb.net/civic-portal?retryWrites=true&w=majority
```

### Step 4: Save the File

Press `Ctrl + S` to save

### Step 5: Restart Your Server

```bash
# Stop current server (Ctrl + C)
# Then start again:
node server.js
```

### Step 6: Verify Connection

You should see:
```
✅ MongoDB Connected
✅ Server running in development mode on port 3000
```

---

## 🎯 COMPLETE .ENV FILE EXAMPLE

Here's how your complete `.env` should look:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# MongoDB Configuration - UPDATE THIS LINE!
MONGODB_URI=mongodb+srv://civicadmin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/civic-portal?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Email Configuration (Optional - for notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

# File Upload Configuration
MAX_FILE_SIZE=5242880
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/jpg

# Map Configuration
MAP_API_KEY=your_map_api_key_here
```

---

## 🔍 TROUBLESHOOTING

### Issue: "Authentication failed"

**Solution:**
- Check username is `civicadmin`
- Check password is correct
- No spaces before or after the connection string

### Issue: "IP not whitelisted"

**Solution:**
1. Go back to MongoDB Atlas
2. Click "Network Access"
3. Add IP: `0.0.0.0/0` (allow all)
4. Wait for status to become "Active"

### Issue: "Connection timeout"

**Solution:**
- Check your internet connection
- Verify the connection string is complete
- Make sure you added `/civic-portal` before the `?`

---

## ✅ AFTER CONNECTING

### Seed Test Data:

```bash
node config/seeder.js
```

This creates test accounts:
- **Admin:** admin@civic.com / admin123
- **Worker:** worker@civic.com / worker123
- **Citizen:** citizen@civic.com / citizen123

### Test Your App:

1. Open: http://localhost:3000
2. Click "Login"
3. Use: admin@civic.com / admin123
4. You should be able to login!

---

## 🎉 SUCCESS!

Once you see:
```
✅ MongoDB Connected
```

Your database is connected and your app is fully functional!

You can now:
- ✅ Register users
- ✅ Login
- ✅ Submit complaints
- ✅ Track complaints
- ✅ Use admin dashboard
- ✅ All features working!

---

## 📞 NEED HELP?

If you're stuck:
1. Check the connection string has no spaces
2. Verify password is correct
3. Make sure IP is whitelisted (0.0.0.0/0)
4. Restart the server after updating .env

**Your app will be fully functional once connected!** 🚀
