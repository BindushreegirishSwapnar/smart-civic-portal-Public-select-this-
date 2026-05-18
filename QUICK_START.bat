@echo off
echo ========================================
echo   SMART CIVIC PORTAL - QUICK START
echo ========================================
echo.

echo Step 1: Testing MongoDB Connection...
echo.
node test-connection.js
if %errorlevel% neq 0 (
    echo.
    echo ❌ MongoDB connection failed!
    echo Please check your internet and MongoDB Atlas settings.
    pause
    exit /b 1
)

echo.
echo Step 2: Seeding Test Accounts...
echo.
node config/seeder.js
if %errorlevel% neq 0 (
    echo.
    echo ❌ Seeding failed!
    pause
    exit /b 1
)

echo.
echo ========================================
echo   ✅ SETUP COMPLETE!
echo ========================================
echo.
echo Now starting the server...
echo.
echo After server starts, open your browser to:
echo http://localhost:3000
echo.
echo Login with:
echo   Email: admin@civic.com
echo   Password: admin123
echo.
echo Press Ctrl+C to stop the server
echo.
pause

npm run dev
