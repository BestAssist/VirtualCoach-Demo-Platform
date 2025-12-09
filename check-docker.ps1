# Script to check if Docker Desktop is running

Write-Host "Checking Docker Desktop status..." -ForegroundColor Cyan

# Check if Docker Desktop process is running
$dockerProcess = Get-Process -Name "Docker Desktop" -ErrorAction SilentlyContinue

if ($dockerProcess) {
    Write-Host "[OK] Docker Desktop process is running" -ForegroundColor Green
} else {
    Write-Host "[WARN] Docker Desktop process not found" -ForegroundColor Yellow
    Write-Host "Please start Docker Desktop from the Start menu" -ForegroundColor White
    exit 1
}

# Try to connect to Docker
Write-Host "`nTesting Docker connection..." -ForegroundColor Cyan
try {
    $dockerVersion = docker --version 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "[OK] Docker CLI is working: $dockerVersion" -ForegroundColor Green
    } else {
        Write-Host "[ERROR] Docker CLI not responding" -ForegroundColor Red
        exit 1
    }
} catch {
    Write-Host "[ERROR] Cannot connect to Docker daemon" -ForegroundColor Red
    Write-Host "Make sure Docker Desktop is fully started (check system tray)" -ForegroundColor Yellow
    exit 1
}

# Test Docker daemon
Write-Host "`nTesting Docker daemon..." -ForegroundColor Cyan
try {
    docker ps 2>&1 | Out-Null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "[OK] Docker daemon is responding!" -ForegroundColor Green
        Write-Host "`n[DONE] Docker is ready to use!" -ForegroundColor Green
        Write-Host "You can now run: docker-compose up --build" -ForegroundColor Cyan
    } else {
        Write-Host "[WARN] Docker daemon not ready yet" -ForegroundColor Yellow
        Write-Host "Wait a few more seconds for Docker Desktop to fully start" -ForegroundColor White
    }
} catch {
    Write-Host "[ERROR] Cannot connect to Docker daemon" -ForegroundColor Red
    Write-Host "Wait for Docker Desktop to finish starting (check system tray icon)" -ForegroundColor Yellow
}

