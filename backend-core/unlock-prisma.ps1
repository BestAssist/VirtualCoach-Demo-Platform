# Script to unlock and fix Prisma DLL lock issues on Windows

Write-Host "Unlocking Prisma files..." -ForegroundColor Yellow

# Step 1: Kill any Node processes that might be locking files
Write-Host "`n1. Checking for Node processes..." -ForegroundColor Cyan
$nodeProcesses = Get-Process | Where-Object {$_.ProcessName -eq "node" -and $_.Path -notlike "*cursor*" -and $_.Path -notlike "*esbuild*"}
if ($nodeProcesses) {
    Write-Host "   Found Node processes. Stopping them..." -ForegroundColor Yellow
    $nodeProcesses | ForEach-Object {
        try {
            Stop-Process -Id $_.Id -Force -ErrorAction SilentlyContinue
            Write-Host "   [OK] Stopped process $($_.Id)" -ForegroundColor Green
        } catch {
            Write-Host "   [WARN] Could not stop process $($_.Id)" -ForegroundColor Yellow
        }
    }
} else {
    Write-Host "   [OK] No Node processes found" -ForegroundColor Green
}

# Step 2: Wait a moment for file handles to release
Write-Host "`n2. Waiting for file handles to release..." -ForegroundColor Cyan
Start-Sleep -Seconds 2

# Step 3: Remove locked Prisma engine files
Write-Host "`n3. Removing Prisma engine files..." -ForegroundColor Cyan
$prismaPaths = @(
    "node_modules\@prisma\engines",
    "node_modules\prisma"
)

foreach ($path in $prismaPaths) {
    if (Test-Path $path) {
        try {
            Remove-Item -Path $path -Recurse -Force -ErrorAction SilentlyContinue
            Write-Host "   [OK] Removed $path" -ForegroundColor Green
        } catch {
            Write-Host "   [WARN] Could not remove $path (may be locked)" -ForegroundColor Yellow
        }
    }
}

# Step 4: Remove any .tmp files
Write-Host "`n4. Cleaning temporary files..." -ForegroundColor Cyan
Get-ChildItem -Path "node_modules" -Filter "*.tmp*" -Recurse -ErrorAction SilentlyContinue | ForEach-Object {
    try {
        Remove-Item $_.FullName -Force -ErrorAction SilentlyContinue
        Write-Host "   [OK] Removed $($_.Name)" -ForegroundColor Green
    } catch {
        Write-Host "   [WARN] Could not remove $($_.Name)" -ForegroundColor Yellow
    }
}

# Step 5: Clear npm cache
Write-Host "`n5. Clearing npm cache..." -ForegroundColor Cyan
npm cache clean --force | Out-Null
Write-Host "   [OK] Cache cleared" -ForegroundColor Green

# Step 6: Reinstall Prisma
Write-Host "`n6. Reinstalling Prisma..." -ForegroundColor Cyan
npm install @prisma/client prisma --save-dev
Write-Host "   [OK] Prisma reinstalled" -ForegroundColor Green

# Step 7: Generate Prisma client
Write-Host "`n7. Generating Prisma client..." -ForegroundColor Cyan
npx prisma generate
if ($LASTEXITCODE -eq 0) {
    Write-Host "   [OK] Prisma client generated successfully!" -ForegroundColor Green
} else {
    Write-Host "   [ERROR] Generation failed. Try closing Cursor/VS Code and running again." -ForegroundColor Red
}

Write-Host "`n[DONE] All steps completed!" -ForegroundColor Green

