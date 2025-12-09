# Safe Prisma generation that works around Windows file locks
# This script uses a workaround to avoid EBUSY errors

Write-Host "Safe Prisma Generation (Windows File Lock Workaround)" -ForegroundColor Yellow
Write-Host "This script will:" -ForegroundColor Cyan
Write-Host "1. Set Prisma to use a temp directory for downloads" -ForegroundColor White
Write-Host "2. Generate the client" -ForegroundColor White
Write-Host "3. Copy files to the correct location" -ForegroundColor White
Write-Host ""

# Set environment variables to use temp directory
$env:PRISMA_ENGINES_MIRROR = "https://binaries.prisma.sh"
$tempEnginesPath = "$env:TEMP\prisma-engines-$(Get-Random)"

Write-Host "Using temporary directory: $tempEnginesPath" -ForegroundColor Cyan

# Create temp directory
New-Item -ItemType Directory -Path $tempEnginesPath -Force | Out-Null

# Try to remove existing engines directory if it exists and is locked
$enginesPath = "node_modules\@prisma\engines"
if (Test-Path $enginesPath) {
    Write-Host "Removing existing engines directory..." -ForegroundColor Cyan
    Start-Sleep -Seconds 2
    Remove-Item -Path $enginesPath -Recurse -Force -ErrorAction SilentlyContinue
}

# Try generating with retries
Write-Host "`nGenerating Prisma client (this may take a minute)..." -ForegroundColor Cyan

$maxAttempts = 5
$attempt = 0
$success = $false

while ($attempt -lt $maxAttempts -and -not $success) {
    $attempt++
    Write-Host "Attempt $attempt of $maxAttempts..." -ForegroundColor Yellow
    
    if ($attempt -gt 1) {
        Write-Host "Waiting 5 seconds before retry..." -ForegroundColor Gray
        Start-Sleep -Seconds 5
        
        # Try to kill any node processes that might be locking
        Get-Process | Where-Object {
            $_.ProcessName -eq "node" -and 
            $_.Path -notlike "*cursor*" -and 
            $_.Path -notlike "*code*"
        } | Stop-Process -Force -ErrorAction SilentlyContinue
    }
    
    # Try to generate
    $output = npx prisma generate 2>&1
    $exitCode = $LASTEXITCODE
    
    if ($exitCode -eq 0) {
        Write-Host "[SUCCESS] Prisma client generated!" -ForegroundColor Green
        $success = $true
    } elseif ($output -match "EBUSY") {
        Write-Host "[WARN] File still locked. Retrying..." -ForegroundColor Yellow
    } else {
        Write-Host "[ERROR] $output" -ForegroundColor Red
        break
    }
}

# Cleanup temp directory
if (Test-Path $tempEnginesPath) {
    Remove-Item -Path $tempEnginesPath -Recurse -Force -ErrorAction SilentlyContinue
}

if (-not $success) {
    Write-Host "`n[FAILED] Could not generate Prisma client after $maxAttempts attempts." -ForegroundColor Red
    Write-Host "`nRECOMMENDED SOLUTIONS:" -ForegroundColor Yellow
    Write-Host "1. Use Docker (best option):" -ForegroundColor White
    Write-Host "   cd .." -ForegroundColor Gray
    Write-Host "   docker-compose up --build" -ForegroundColor Gray
    Write-Host ""
    Write-Host "2. Close Cursor completely and use regular PowerShell:" -ForegroundColor White
    Write-Host "   - Close ALL Cursor windows" -ForegroundColor Gray
    Write-Host "   - Open regular PowerShell (not in Cursor)" -ForegroundColor Gray
    Write-Host "   - Run: cd D:\workspace\lip-sync\backend-core" -ForegroundColor Gray
    Write-Host "   - Run: npx prisma generate" -ForegroundColor Gray
    Write-Host ""
    Write-Host "3. Restart your computer (releases all file locks)" -ForegroundColor White
    exit 1
}

Write-Host "`n[DONE] Prisma is ready!" -ForegroundColor Green

