# MongoDB Installation Guide

## Option 1: Install MongoDB Locally (Recommended for Development)

### Windows Installation

1. **Download MongoDB Community Server**
   - Go to: https://www.mongodb.com/try/download/community
   - Select: Windows, MSI package
   - Download and run the installer

2. **Installation Steps**
   - Choose "Complete" installation
   - Install MongoDB as a Windows Service ✅
   - Install MongoDB Compass (GUI tool) ✅
   - Click Install

3. **Verify Installation**
   ```powershell
   mongod --version
   ```

4. **Start MongoDB Service**
   ```powershell
   net start MongoDB
   ```

5. **Check if Running**
   ```powershell
   Get-Service MongoDB
   ```

### Linux (Ubuntu/Debian) Installation

```bash
# Import MongoDB public key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Create list file
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Update packages
sudo apt-get update

# Install MongoDB
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod

# Enable on boot
sudo systemctl enable mongod

# Check status
sudo systemctl status mongod
```

### macOS Installation

```bash
# Install using Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Check status
brew services list
```

## Option 2: Use MongoDB Atlas (Cloud - No Installation)

### Free Cloud Database

1. **Create Account**
   - Go to: https://www.mongodb.com/cloud/atlas
   - Sign up for free

2. **Create Cluster**
   - Choose FREE tier (M0)
   - Select region closest to you
   - Click "Create Cluster"

3. **Setup Database Access**
   - Go to "Database Access"
   - Add new database user
   - Set username and password
   - Save credentials

4. **Setup Network Access**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Choose "Allow Access from Anywhere" (for development)
   - Confirm

5. **Get Connection String**
   - Go to "Clusters"
   - Click "Connect"
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your password

6. **Update .env File**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/civic_complaint_system?retryWrites=true&w=majority
   ```

## Option 3: Use Docker (Quick Setup)

```bash
# Pull MongoDB image
docker pull mongo

# Run MongoDB container
docker run -d -p 27017:27017 --name mongodb mongo

# Check if running
docker ps
```

## Verify Connection

After installation, restart your application:

```bash
npm run dev
```

You should see:
```
MongoDB Connected: localhost
Server running in development mode on port 3000
```

## Troubleshooting

### MongoDB not starting?

**Windows:**
```powershell
# Check service status
Get-Service MongoDB

# Start service
net start MongoDB

# If service doesn't exist, run manually:
mongod --dbpath C:\data\db
```

**Linux/Mac:**
```bash
# Check status
sudo systemctl status mongod

# View logs
sudo journalctl -u mongod

# Restart
sudo systemctl restart mongod
```

### Connection refused error?

1. Make sure MongoDB is running
2. Check if port 27017 is available
3. Verify MONGODB_URI in .env file
4. Check firewall settings

### Still having issues?

Use MongoDB Atlas (Option 2) - it's free and requires no installation!

---

**Need Help?** Check the official docs: https://docs.mongodb.com/manual/installation/
