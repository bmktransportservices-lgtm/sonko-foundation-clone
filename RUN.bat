@echo off
REM African Village Foundation - Project Launcher
REM This batch file starts the development server

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║  African Village Foundation - Development Server Launcher  ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Get the directory where this script is located
setlocal enabledelayedexpansion
set SCRIPT_DIR=%~dp0

REM Change to project directory
cd /d "%SCRIPT_DIR%"

REM Check if node_modules exists, if not install dependencies
if not exist "node_modules" (
    echo Installing dependencies...
    echo.
    call npm install
    echo.
)

REM Clear any previous instances on port 3000
echo Checking for existing processes...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3000"') do (
    taskkill /PID %%a /F 2>nul
)

echo.
echo Starting development server...
echo.
echo ════════════════════════════════════════════════════════════
echo ✅ Server is starting...
echo.
echo 🌐 Access the app:
echo    Local:        http://localhost:3000
echo    Network IP:   http://192.168.56.1:3000
echo.
echo To stop: Press Ctrl+C
echo ════════════════════════════════════════════════════════════
echo.

REM Start the development server
call npm run dev

pause
