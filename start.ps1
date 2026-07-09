# ═══════════════════════════════════════════════════════════════
# CloudSoft Technology — One-Click Production Start (Windows)
# ═══════════════════════════════════════════════════════════════
# Usage: Right-click → Run with PowerShell, OR:  .\start.ps1

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

Write-Host ""
Write-Host "═══════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "  CloudSoft Technology — Production Launcher" -ForegroundColor Cyan
Write-Host "═══════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""

# Step 1: Install frontend dependencies
Write-Host "[1/4] Installing frontend dependencies..." -ForegroundColor Yellow
Set-Location "$root\frontend"
if (-not (Test-Path "node_modules")) {
    npm.cmd ci --production=false
} else {
    Write-Host "       Already installed." -ForegroundColor Gray
}

# Step 2: Build frontend for production
Write-Host "[2/4] Building frontend for production..." -ForegroundColor Yellow
npm.cmd run build
if ($LASTEXITCODE -ne 0) { throw "Frontend build failed." }

# Step 3: Install backend PHP dependencies
Write-Host "[3/4] Installing backend PHP dependencies..." -ForegroundColor Yellow
Set-Location "$root\backend"
if (-not (Test-Path "vendor")) {
    composer.phar install --no-dev --optimize-autoloader --no-interaction 2>$null
    if ($LASTEXITCODE -ne 0) {
        # Try without .phar extension
        composer install --no-dev --optimize-autoloader --no-interaction
    }
} else {
    Write-Host "       Already installed." -ForegroundColor Gray
}

# Step 4: Start PHP built-in server
Write-Host "[4/4] Starting PHP development server..." -ForegroundColor Green
Write-Host ""
Write-Host "  Application: http://localhost:8081" -ForegroundColor White
Write-Host "  API Health:  http://localhost:8081/api/health" -ForegroundColor White
Write-Host "  Dashboard:   http://localhost:8081/dashboard" -ForegroundColor White
Write-Host ""
Write-Host "  Press Ctrl+C to stop the server." -ForegroundColor Gray
Write-Host ""

$env:APP_ENV = "production"
php -S localhost:8081 -t "$root\backend\public"
