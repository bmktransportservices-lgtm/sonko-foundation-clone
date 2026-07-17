# African Village Foundation - Project Launcher (PowerShell)
# This script starts the development server with helpful utilities

Write-Host @"
╔════════════════════════════════════════════════════════════╗
║  African Village Foundation - Development Server Launcher   ║
╚════════════════════════════════════════════════════════════╝

"@ -ForegroundColor Cyan

# Get script directory
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommandPath

# Change to project directory
Set-Location -Path $ScriptDir

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
    Write-Host ""
    & npm install
    Write-Host ""
}

# Kill any existing process on port 3000
Write-Host "🧹 Checking for existing processes..." -ForegroundColor Yellow
$existing = Get-Process | Where-Object { $_.ProcessName -like "*node*" }
if ($existing) {
    Write-Host "⚠️  Found running Node process, stopping..." -ForegroundColor Yellow
    $existing | Stop-Process -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 1
}

Write-Host ""
Write-Host "🚀 Starting development server..." -ForegroundColor Green
Write-Host ""
Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "✅ Server is starting..." -ForegroundColor Green
Write-Host ""
Write-Host "🌐 Access the app:" -ForegroundColor Cyan
Write-Host "   Local:        http://localhost:3000" -ForegroundColor White
Write-Host "   Network IP:   http://192.168.56.1:3000" -ForegroundColor White
Write-Host ""
Write-Host "📱 Share Network URL with mobile devices on your network" -ForegroundColor Cyan
Write-Host ""
Write-Host "To stop: Press Ctrl+C" -ForegroundColor Yellow
Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""

# Start development server
& npm run dev

# Keep window open on error
if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "❌ Error starting server. Press any key to exit..." -ForegroundColor Red
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
}
