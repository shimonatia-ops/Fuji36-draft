# Quick Share Script for Fuji36 Website
# This script helps you share your local dev server temporarily

Write-Host "=== Fuji36 Website Sharing Tool ===" -ForegroundColor Cyan
Write-Host ""

# Check if ngrok is installed
$ngrokInstalled = Get-Command ngrok -ErrorAction SilentlyContinue

if (-not $ngrokInstalled) {
    Write-Host "ngrok is not installed!" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "To install ngrok:" -ForegroundColor Yellow
    Write-Host "1. Download from: https://ngrok.com/download" -ForegroundColor White
    Write-Host "2. Extract and add to PATH, OR" -ForegroundColor White
    Write-Host "3. Install via: choco install ngrok" -ForegroundColor White
    Write-Host ""
    Write-Host "Alternative: Use local network sharing (see SHARING_GUIDE.md)" -ForegroundColor Yellow
    exit
}

# Check if dev server is running on port 5173
$portInUse = Test-NetConnection -ComputerName localhost -Port 5173 -InformationLevel Quiet -WarningAction SilentlyContinue

if (-not $portInUse) {
    Write-Host "Starting Vite dev server..." -ForegroundColor Green
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; npm run dev"
    Write-Host "Waiting 5 seconds for server to start..." -ForegroundColor Yellow
    Start-Sleep -Seconds 5
}

Write-Host ""
Write-Host "Starting ngrok tunnel..." -ForegroundColor Green
Write-Host "Your website will be available at the URL shown below" -ForegroundColor Cyan
Write-Host "Share this URL with your 3 people!" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C to stop sharing" -ForegroundColor Yellow
Write-Host ""

# Start ngrok
ngrok http 5173
