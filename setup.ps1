#!/usr/bin/env pwsh
# PayHero Foundation App - Setup Script

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "PayHero Foundation App Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
$nodeCheck = Get-Command node -ErrorAction SilentlyContinue
if (-not $nodeCheck) {
    Write-Host "ERROR: Node.js is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

Write-Host "✓ Node.js found" -ForegroundColor Green

# Check if npm is installed
$npmCheck = Get-Command npm -ErrorAction SilentlyContinue
if (-not $npmCheck) {
    Write-Host "ERROR: npm is not installed or not in PATH" -ForegroundColor Red
    exit 1
}

Write-Host "✓ npm found" -ForegroundColor Green

# Install dependencies
Write-Host ""
Write-Host "Installing dependencies..." -ForegroundColor Yellow
& npm install --legacy-peer-deps

if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Failed to install dependencies" -ForegroundColor Red
    exit 1
}

Write-Host "✓ Dependencies installed" -ForegroundColor Green

# Check for .env.local
if (-not (Test-Path ".env.local")) {
    Write-Host ""
    Write-Host "WARNING: .env.local not found!" -ForegroundColor Yellow
    Write-Host "Please copy .env.example to .env.local and update PayHero credentials:" -ForegroundColor Yellow
    Write-Host "  PAYHERO_API_USERNAME=your_username" -ForegroundColor Gray
    Write-Host "  PAYHERO_API_PASSWORD=your_password" -ForegroundColor Gray
    Write-Host "  PAYHERO_CHANNEL_ID=your_channel_id" -ForegroundColor Gray
    Write-Host ""
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Setup Complete!" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "To start the development server, run:" -ForegroundColor Green
Write-Host "  npm run dev" -ForegroundColor Cyan
Write-Host ""
Write-Host "The app will be available at http://localhost:3000" -ForegroundColor Green
Write-Host ""
Write-Host "For detailed testing instructions, see SETUP_AND_TESTING.md" -ForegroundColor Yellow
Write-Host ""
