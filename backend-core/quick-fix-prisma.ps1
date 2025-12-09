# Quick fix - run this AFTER closing Cursor/VS Code

Write-Host "Quick Prisma Fix - Make sure Cursor/VS Code is CLOSED!" -ForegroundColor Yellow
Write-Host "Press any key to continue..." -ForegroundColor Cyan
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

# Remove the problematic directory
$enginesPath = "node_modules\@prisma\engines"
if (Test-Path $enginesPath) {
    Write-Host "Removing engines directory..." -ForegroundColor Cyan
    Remove-Item -Path $enginesPath -Recurse -Force -ErrorAction SilentlyContinue
}

# Generate again
Write-Host "Generating Prisma client..." -ForegroundColor Cyan
npx prisma generate

if ($LASTEXITCODE -eq 0) {
    Write-Host "[SUCCESS] Prisma client generated!" -ForegroundColor Green
} else {
    Write-Host "[FAILED] Still locked. Try:" -ForegroundColor Red
    Write-Host "1. Close ALL Cursor/VS Code windows" -ForegroundColor Yellow
    Write-Host "2. Close File Explorer windows in this directory" -ForegroundColor Yellow
    Write-Host "3. Run this script again" -ForegroundColor Yellow
}

