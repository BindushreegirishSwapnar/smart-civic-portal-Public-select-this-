@echo off
echo ========================================
echo  Smart Civic Portal - Quick Setup
echo ========================================
echo.
echo This will help you get started quickly!
echo.
echo Step 1: Installing dependencies...
call npm install
echo.
echo Step 2: Checking MongoDB...
net start MongoDB 2>nul
if %errorlevel% equ 0 (
    echo ✅ MongoDB is running!
) else (
    echo ⚠️  MongoDB not found or not running
    echo.
    echo Please choose:
    echo 1. Install MongoDB locally
    echo 2. Use MongoDB Atlas cloud - FREE
    echo.
    echo For MongoDB Atlas setup, see: CONNECT_DATABASE.md
    echo.
)
echo.
echo Step 3: Starting server...
echo.
node server.js
pause
