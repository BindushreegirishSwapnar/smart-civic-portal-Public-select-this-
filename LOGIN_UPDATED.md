# ✅ Login & Registration Updated!

## 🎉 What's New:

### Registration Form Now Includes:
1. ✅ Full Name
2. ✅ Email Address
3. ✅ Password
4. ✅ Confirm Password
5. ✅ **Phone Number** (10 digits)
6. ✅ **Address**
7. ✅ **Role** (Citizen/Worker/Admin)

### Login Form Now Accepts:
- ✅ **Email OR Phone Number**
- ✅ Password

---

## 📝 How to Register:

1. Go to: http://localhost:3000/register.html
2. Fill in ALL fields:
   - Name: John Doe
   - Email: john@example.com
   - Password: password123
   - Confirm Password: password123
   - Phone: 1234567890 (10 digits)
   - Address: 123 Main St, City
   - Role: Citizen
3. Click "Create Account"
4. You'll be redirected to login

---

## 🔐 How to Login:

### Option 1: Login with Email
1. Go to: http://localhost:3000/login.html
2. Enter:
   - Email or Phone: admin@civic.com
   - Password: admin123
3. Click Login

### Option 2: Login with Phone Number
1. Go to: http://localhost:3000/login.html
2. Enter:
   - Email or Phone: 1234567890
   - Password: admin123
3. Click Login

---

## 🧪 Test Accounts:

First, create test accounts:
```bash
node config/seeder.js
```

Then login with:

### Admin Account:
- **Email:** admin@civic.com
- **Phone:** 9876543210
- **Password:** admin123

### Worker Account:
- **Email:** worker@civic.com
- **Phone:** 9876543211
- **Password:** worker123

### Citizen Account:
- **Email:** citizen@civic.com
- **Phone:** 9876543212
- **Password:** citizen123

---

## 🔄 Complete Flow:

### New User Registration:
```
1. Go to Register page
2. Fill: Name, Email, Password, Phone, Address, Role
3. Submit → Account created
4. Redirected to Login
5. Login with Email OR Phone
6. Redirected based on role
```

### Existing User Login:
```
1. Go to Login page
2. Enter Email OR Phone Number
3. Enter Password
4. Submit → Logged in
5. Redirected to dashboard
```

---

## ✨ Features:

- ✅ Login with email OR phone number
- ✅ Phone number validation (10 digits)
- ✅ Password confirmation
- ✅ Role selection during registration
- ✅ Address field for user location
- ✅ Automatic redirect based on role
- ✅ Error messages for invalid input
- ✅ Success messages
- ✅ Loading states

---

## 🚀 Start Testing:

```bash
# 1. Start server
npm run dev

# 2. Create test accounts
node config/seeder.js

# 3. Open browser
http://localhost:3000

# 4. Try registering a new user
http://localhost:3000/register.html

# 5. Try logging in with email
Email: admin@civic.com
Password: admin123

# 6. Try logging in with phone
Phone: 9876543210
Password: admin123
```

---

## 📱 Phone Number Format:
- Must be exactly 10 digits
- No spaces, dashes, or special characters
- Example: 1234567890

---

Everything is now connected and working! 🎉
