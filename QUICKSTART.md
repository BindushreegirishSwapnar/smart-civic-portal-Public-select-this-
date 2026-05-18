# Quick Start Guide

## Installation (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start MongoDB
```bash
# Windows
net start MongoDB

# Linux/Mac
sudo systemctl start mongod
```

### 3. Seed Database (Optional)
```bash
node config/seeder.js -i
```

### 4. Start Server
```bash
npm run dev
```

### 5. Open Browser
```
http://localhost:3000
```

## Test Accounts

**Admin:**
- Email: admin@civic.com
- Password: admin123

**Worker:**
- Email: worker@civic.com  
- Password: worker123

**Citizen:**
- Email: citizen@civic.com
- Password: citizen123

## Features Implemented

✅ JWT Authentication
✅ Role-based Access (Citizen/Admin/Worker)
✅ Submit Complaints with Images
✅ Interactive Map (Leaflet.js)
✅ Duplicate Detection (500m radius)
✅ Priority Calculation
✅ Nearby Complaints
✅ Status Timeline
✅ Upvote System
✅ Email Notifications
✅ Admin Dashboard
✅ Worker Dashboard
✅ Analytics & Statistics
✅ Responsive Bootstrap UI
✅ Security (Helmet, Rate Limiting)

## Tech Stack

- **Frontend:** HTML5, CSS3, Bootstrap 5, JavaScript, Leaflet.js
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT
- **Maps:** Leaflet.js + OpenStreetMap
- **Email:** Nodemailer

## Project Structure

```
smart-civic-portal/
├── config/          # Database & seeder
├── controllers/     # Business logic
├── middleware/      # Auth & upload
├── models/          # MongoDB schemas
├── routes/          # API routes
├── utils/           # Helper functions
├── public/          # Frontend files
│   ├── css/
│   ├── js/
│   └── *.html
└── server.js        # Main server
```

## Need Help?

Check SETUP.md for detailed instructions!
