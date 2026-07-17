@echo off
REM African Village Foundation - Production Build & Run
REM This script builds and runs the production version

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║  African Village Foundation - Production Build             ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Get the directory where this script is located
setlocal enabledelayedexpansion
set SCRIPT_DIR=%~dp0

REM Change to project directory
cd /d "%SCRIPT_DIR%"

REM Build the project
echo Building production version...
echo.
call npm run build

if %ERRORLEVEL% neq 0 (
    echo.
    echo ❌ Build failed! Please check the errors above.
    pause
    exit /b 1
)

echo.
echo Build completed successfully!
echo.
echo Starting production server...
echo.
echo ════════════════════════════════════════════════════════════
echo ✅ Production server is starting...
echo.
echo 🌐 Access the app:
echo    http://localhost:3000
echo.
echo To stop: Press Ctrl+C
echo ════════════════════════════════════════════════════════════
echo.

REM Start the production server
call npm run start

pause
