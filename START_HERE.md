# 🚀 QUICK START GUIDE - Smart Civic Portal

## ✅ Your Application is Ready!

### 📍 Step 1: Start the Server

```bash
node server.js
```

The server will start on: **http://localhost:3000**

---

### 📍 Step 2: Clear Browser Cache (IMPORTANT!)

You were seeing plain HTML because of browser caching. Do ONE of these:

**Option A: Hard Refresh**
- Press `Ctrl + Shift + R` (Windows/Linux)
- Or `Cmd + Shift + R` (Mac)

**Option B: Clear Cache**
- Press `Ctrl + Shift + Delete`
- Select "Cached images and files"
- Click "Clear data"

**Option C: Use Incognito Mode**
- Press `Ctrl + Shift + N`
- Open `http://localhost:3000`

---

### 📍 Step 3: Access the Portal

Open your browser and go to:
```
http://localhost:3000
```

You should now see a beautiful Bootstrap-styled homepage with:
- Purple gradient navbar
- Hero section with buttons
- "How It Works" cards
- Professional footer

---

### 📍 Step 4: Test Login

Click "Login" in the navbar or go to:
```
http://localhost:3000/login.html
```

**Test Accounts:**
- **Admin:** admin@civic.com / admin123
- **Worker:** worker@civic.com / worker123
- **Citizen:** citizen@civic.com / citizen123

---

### 📍 Step 5: Create New Account

Click "Register" or go to:
```
http://localhost:3000/register.html
```

Fill in:
- Full Name
- Email
- Password (minimum 6 characters)
- Confirm Password

---

## 🎯 What's Working Now

✅ Beautiful Bootstrap 5 UI with purple gradient theme
✅ Responsive navigation bar
✅ Login page with inline CSS (no cache issues)
✅ Register page for new users
✅ Authentication system with JWT tokens
✅ Role-based access (Admin/Worker/Citizen)
✅ Submit complaint page
✅ Track complaint page
✅ Admin dashboard
✅ Voice recorder feature
✅ AI Chatbot (bottom-right corner)

---

## 🔧 Troubleshooting

### Still seeing plain HTML?
1. Make sure server is running (`node server.js`)
2. Clear browser cache completely
3. Try Incognito mode
4. Check browser console (F12) for errors

### Login not working?
1. Check if MongoDB is running (optional for frontend testing)
2. Check browser console for API errors
3. Verify you're using correct test credentials

### Bootstrap not loading?
1. Check your internet connection (Bootstrap loads from CDN)
2. Try accessing: https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css
3. If blocked, you may need to download Bootstrap locally

---

## 📁 Key Files

- **Homepage:** `public/index.html`
- **Login:** `public/login.html`
- **Register:** `public/register.html`
- **Login Logic:** `public/js/login.js`
- **Auth Helper:** `public/js/config.js`
- **Server:** `server.js`

---

## 🎨 Features

### Home Page
- Modern purple gradient design
- Responsive navigation
- Hero section with call-to-action buttons
- Feature cards with hover effects

### Login Page
- Centered card design
- Purple gradient background
- Form validation
- Test account credentials displayed
- Success/error messages

### Register Page
- Clean Bootstrap form
- Password confirmation
- Email validation
- Automatic redirect after registration

---

## 📞 Need Help?

If you're still having issues:
1. Check that `node server.js` is running
2. Open browser console (F12) and check for errors
3. Verify the URL is exactly `http://localhost:3000`
4. Make sure port 3000 is not blocked by firewall

---

## 🎉 You're All Set!

Your Smart Civic Portal is ready for the hackathon. All pages are styled with Bootstrap, login system is working, and the UI looks professional!
