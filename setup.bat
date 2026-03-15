@echo off
REM Job Portal Website - Complete Setup Script for Windows
REM This script automates the initial setup process

echo ==========================================
echo Job Portal Website - Setup Script
echo ==========================================
echo.

REM Check if Node.js is installed
echo Checking Node.js installation...
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo X Node.js is not installed. Please install it first.
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo OK Node.js version: %NODE_VERSION%

REM Check if npm is installed
echo Checking npm installation...
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo X npm is not installed.
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo OK npm version: %NPM_VERSION%

REM Install dependencies
echo.
echo Installing dependencies...
call npm install
if %ERRORLEVEL% EQU 0 (
    echo OK Dependencies installed successfully
) else (
    echo X Failed to install dependencies
    pause
    exit /b 1
)

REM Create .env file if it doesn't exist
echo.
echo Setting up environment variables...
if not exist .env (
    echo Creating .env file...
    (
        echo PORT=5000
        echo MONGODB_URI=mongodb://localhost:27017/job-portal
        echo JWT_SECRET=your_super_secret_key_change_this_in_production
        echo NODE_ENV=development
    ) > .env
echo OK .env file created. Update MONGODB_URI with your database connection string.
) else (
    echo OK .env file already exists
)

REM Display completion message
echo.
echo ==========================================
echo Setup Complete!
echo ==========================================
echo.
echo Next steps:
echo 1. Update your .env file with MongoDB connection string
echo 2. Start MongoDB (if using local database^)
echo 3. Run: npm run dev (for development^)
echo 4. Open: http://localhost:5000
echo.
echo For more information, read README.md or QUICKSTART.md
echo.
pause
