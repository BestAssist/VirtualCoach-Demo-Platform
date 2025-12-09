# Script to close Cursor and VS Code processes to unlock Prisma files

Write-Host "Closing IDE processes to unlock files..." -ForegroundColor Yellow
Write-Host "WARNING: This will close ALL Cursor and VS Code windows!" -ForegroundColor Red
Write-Host "Press Ctrl+C to cancel, or any other key to continue..." -ForegroundColor Cyan
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

$cursorProcesses = Get-Process | Where-Object {$_.ProcessName -eq "Cursor"}
$codeProcesses = Get-Process | Where-Object {$_.ProcessName -eq "Code"}

$total = $cursorProcesses.Count + $codeProcesses.Count

if ($total -eq 0) {
    Write-Host "No IDE processes found. Files should be unlocked." -ForegroundColor Green
} else {
    Write-Host "`nFound $total IDE processes. Closing..." -ForegroundColor Yellow
    
    if ($cursorProcesses) {
        Write-Host "Closing $($cursorProcesses.Count) Cursor process(es)..." -ForegroundColor Cyan
        $cursorProcesses | ForEach-Object {
            try {
                Stop-Process -Id $_.Id -Force
                Write-Host "  [OK] Closed Cursor process $($_.Id)" -ForegroundColor Green
            } catch {
                Write-Host "  [WARN] Could not close process $($_.Id)" -ForegroundColor Yellow
            }
        }
    }
    
    if ($codeProcesses) {
        Write-Host "Closing $($codeProcesses.Count) VS Code process(es)..." -ForegroundColor Cyan
        $codeProcesses | ForEach-Object {
            try {
                Stop-Process -Id $_.Id -Force
                Write-Host "  [OK] Closed VS Code process $($_.Id)" -ForegroundColor Green
            } catch {
                Write-Host "  [WARN] Could not close process $($_.Id)" -ForegroundColor Yellow
            }
        }
    }
    
    Write-Host "`nWaiting 5 seconds for file handles to release..." -ForegroundColor Cyan
    Start-Sleep -Seconds 5
    
    Write-Host "`n[DONE] IDE processes closed." -ForegroundColor Green
    Write-Host "Now run: npx prisma generate" -ForegroundColor Cyan
}

