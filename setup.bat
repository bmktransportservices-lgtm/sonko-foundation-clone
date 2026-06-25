@echo off
REM PayHero Foundation App - Setup Script for Windows

echo.
echo ========================================
echo PayHero Foundation App Setup
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    exit /b 1
)

echo ✓ Node.js found

REM Check if npm is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: npm is not installed or not in PATH
    exit /b 1
)

echo ✓ npm found

REM Install dependencies
echo.
echo Installing dependencies...
call npm install --legacy-peer-deps

if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    exit /b 1
)

echo ✓ Dependencies installed

REM Check for .env.local
if not exist ".env.local" (
    echo.
    echo WARNING: .env.local not found!
    echo Please copy .env.example to .env.local and update PayHero credentials:
    echo   PAYHERO_API_USERNAME=your_username
    echo   PAYHERO_API_PASSWORD=your_password
    echo   PAYHERO_CHANNEL_ID=your_channel_id
    echo.
)

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the development server, run:
echo   npm run dev
echo.
echo The app will be available at http://localhost:3000
echo.
echo For detailed testing instructions, see SETUP_AND_TESTING.md
echo.
