# ═══════════════════════════════════════════
# CloudSoft Technology — Quick Backend Run
# ═══════════════════════════════════════════
# Usage: .\run.ps1

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "Starting PHP backend on http://localhost:8081 ..." -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop." -ForegroundColor Gray
Write-Host ""

$env:APP_ENV = "development"
php -S localhost:8081 -t "$root\public"
