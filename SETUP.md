# Complete Setup Guide

## Prerequisites Installation

### 1. Install Node.js
Download and install from: https://nodejs.org/
```bash
# Verify installation
node --version
npm --version
```

### 2. Install MongoDB

**Windows:**
1. Download from: https://www.mongodb.com/try/download/community
2. Run installer
3. Install as Windows Service
4. Verify: `mongod --version`

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

## Project Setup

### Step 1: Install Dependencies
```bash
npm install
```

This will install:
- express (Web framework)
- mongoose (MongoDB ODM)
- bcryptjs (Password hashing)
- jsonwebtoken (JWT authentication)
- multer (File uploads)
- nodemailer (Email service)
- helmet (Security)
- cors (Cross-origin requests)
- dotenv (Environment variables)
- express-validator (Input validation)
- compression (Response compression)
- express-rate-limit (Rate limiting)

### Step 2: Configure Environment
Copy `.env.example` to `.env` and update values:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/civic_complaint_system
JWT_SECRET=generate_a_random_32_character_string_here
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_gmail_app_password
MAX_FILE_SIZE=5242880
```

### Step 3: Generate JWT Secret
```bash
# Node.js command
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Step 4: Setup Gmail for Notifications (Optional)

1. Go to Google Account settings
2. Enable 2-Factor Authentication
3. Generate App Password:
   - Go to Security → App passwords
   - Select "Mail" and your device
   - Copy the 16-character password
4. Use this password in EMAIL_PASSWORD

### Step 5: Seed Database
```bash
# Import sample users
node config/seeder.js -i

# Delete all data
node config/seeder.js -d
```

### Step 6: Start Application
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

### Step 7: Access Application
Open browser: http://localhost:3000

## Default Login Credentials

### Admin
- Email: admin@civic.com
- Password: admin123

### Worker
- Email: worker@civic.com
- Password: worker123

### Citizen
- Email: citizen@civic.com
- Password: citizen123

## Testing the Application

### 1. Register New User
- Go to Register page
- Fill in details
- Submit form
- Check MongoDB for new user

### 2. Login
- Use credentials
- Verify JWT token in browser console
- Check localStorage for token

### 3. Submit Complaint
- Login as citizen
- Go to Submit Complaint
- Fill form with location
- Upload image
- Submit

### 4. Admin Functions
- Login as admin
- View all complaints
- Assign to worker
- Update status

### 5. Worker Functions
- Login as worker
- View assigned complaints
- Update progress
- Upload resolution photo

## Troubleshooting

### MongoDB Connection Error
```bash
# Check if MongoDB is running
# Windows
net start MongoDB

# Linux/Mac
sudo systemctl status mongod
```

### Port Already in Use
```bash
# Windows - Find and kill process
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### File Upload Issues
```bash
# Ensure uploads directory exists
mkdir -p public/uploads

# Check permissions (Linux/Mac)
chmod 755 public/uploads
```

## Development Tips

### 1. Use Nodemon for Auto-Reload
Already configured in package.json:
```bash
npm run dev
```

### 2. MongoDB GUI Tools
- MongoDB Compass (Official)
- Robo 3T
- Studio 3T

### 3. API Testing
- Postman
- Thunder Client (VS Code extension)
- curl commands

### 4. Debug Mode
```bash
# Enable debug logs
DEBUG=* npm run dev
```

## Production Deployment

### 1. Environment Variables
Set all production values in hosting platform

### 2. MongoDB Atlas Setup
1. Create account at mongodb.com/cloud/atlas
2. Create cluster
3. Get connection string
4. Update MONGODB_URI

### 3. Security Checklist
- [ ] Change JWT_SECRET
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS
- [ ] Configure CORS properly
- [ ] Set up rate limiting
- [ ] Enable MongoDB authentication
- [ ] Use environment variables
- [ ] Set up logging
- [ ] Configure backup strategy

### 4. Recommended Hosting
- **Backend**: Heroku, Railway, Render, DigitalOcean
- **Database**: MongoDB Atlas
- **File Storage**: AWS S3, Cloudinary

## Common Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Start production server
npm start

# Seed database
node config/seeder.js -i

# Clear database
node config/seeder.js -d

# Check for updates
npm outdated

# Update packages
npm update
```

## Support

For issues:
1. Check this guide
2. Review error logs
3. Check MongoDB connection
4. Verify environment variables
5. Open GitHub issue

---

**Happy Coding! 🚀**
