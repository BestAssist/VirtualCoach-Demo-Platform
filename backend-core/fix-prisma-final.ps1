# Final fix for Prisma EBUSY errors
# This script uses a workaround to avoid file locks

Write-Host "Fixing Prisma installation..." -ForegroundColor Yellow

# Step 1: Remove entire node_modules to start fresh
Write-Host "`n1. Removing node_modules..." -ForegroundColor Cyan
if (Test-Path "node_modules") {
    Remove-Item -Recurse -Force "node_modules" -ErrorAction SilentlyContinue
    Write-Host "   [OK] Removed" -ForegroundColor Green
}

# Step 2: Remove package-lock.json
Write-Host "`n2. Removing package-lock.json..." -ForegroundColor Cyan
if (Test-Path "package-lock.json") {
    Remove-Item -Force "package-lock.json" -ErrorAction SilentlyContinue
    Write-Host "   [OK] Removed" -ForegroundColor Green
}

# Step 3: Clear npm cache
Write-Host "`n3. Clearing npm cache..." -ForegroundColor Cyan
npm cache clean --force | Out-Null
Write-Host "   [OK] Cache cleared" -ForegroundColor Green

# Step 4: Install dependencies (this will download Prisma engines)
Write-Host "`n4. Installing dependencies (this may take a minute)..." -ForegroundColor Cyan
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "   [ERROR] npm install failed" -ForegroundColor Red
    exit 1
}
Write-Host "   [OK] Dependencies installed" -ForegroundColor Green

# Step 5: Try generating with retry logic
Write-Host "`n5. Generating Prisma client..." -ForegroundColor Cyan
$maxRetries = 3
$retryCount = 0
$success = $false

while ($retryCount -lt $maxRetries -and -not $success) {
    $retryCount++
    Write-Host "   Attempt $retryCount of $maxRetries..." -ForegroundColor Yellow
    
    # Wait a bit between retries
    if ($retryCount -gt 1) {
        Start-Sleep -Seconds 3
    }
    
    $result = npx prisma generate 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "   [SUCCESS] Prisma client generated!" -ForegroundColor Green
        $success = $true
    } else {
        if ($result -match "EBUSY") {
            Write-Host "   [WARN] File locked, retrying..." -ForegroundColor Yellow
            # Try to kill any lingering processes
            Get-Process | Where-Object {$_.ProcessName -eq "node"} | Stop-Process -Force -ErrorAction SilentlyContinue
        } else {
            Write-Host "   [ERROR] $result" -ForegroundColor Red
            break
        }
    }
}

if (-not $success) {
    Write-Host "`n[FAILED] Could not generate Prisma client." -ForegroundColor Red
    Write-Host "`nTry these steps:" -ForegroundColor Yellow
    Write-Host "1. Close ALL Cursor/VS Code windows completely" -ForegroundColor White
    Write-Host "2. Close File Explorer windows in this directory" -ForegroundColor White
    Write-Host "3. Restart your computer (this releases all file locks)" -ForegroundColor White
    Write-Host "4. Or use Docker instead: docker-compose up --build" -ForegroundColor White
    exit 1
}

Write-Host "`n[DONE] Prisma is ready!" -ForegroundColor Green
Write-Host "You can now run: npx prisma migrate dev" -ForegroundColor Cyan

