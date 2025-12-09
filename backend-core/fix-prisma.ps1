# PowerShell script to fix Prisma EBUSY errors on Windows

Write-Host "Fixing Prisma installation issues..." -ForegroundColor Yellow

# Step 1: Remove node_modules and lock files
Write-Host "`n1. Cleaning node_modules..." -ForegroundColor Cyan
if (Test-Path "node_modules") {
    Remove-Item -Recurse -Force "node_modules" -ErrorAction SilentlyContinue
    Write-Host "   ✓ Removed node_modules" -ForegroundColor Green
}

if (Test-Path "package-lock.json") {
    Remove-Item -Force "package-lock.json" -ErrorAction SilentlyContinue
    Write-Host "   ✓ Removed package-lock.json" -ForegroundColor Green
}

# Step 2: Clear npm cache
Write-Host "`n2. Clearing npm cache..." -ForegroundColor Cyan
npm cache clean --force
Write-Host "   ✓ Cache cleared" -ForegroundColor Green

# Step 3: Reinstall dependencies
Write-Host "`n3. Installing dependencies..." -ForegroundColor Cyan
npm install
Write-Host "   ✓ Dependencies installed" -ForegroundColor Green

# Step 4: Generate Prisma client
Write-Host "`n4. Generating Prisma client..." -ForegroundColor Cyan
npx prisma generate
Write-Host "   ✓ Prisma client generated" -ForegroundColor Green

Write-Host "`n✅ Done! You can now run 'npx prisma migrate dev'" -ForegroundColor Green

