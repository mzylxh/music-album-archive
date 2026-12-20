@echo off
setlocal
cd /d "%~dp0"
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "$r='%~dp0'; $m=Get-ChildItem -LiteralPath $r -Directory | ForEach-Object { Get-ChildItem -LiteralPath $_.FullName -File -Filter *.ps1 } | Where-Object { Select-String -LiteralPath $_.FullName -Pattern 'function Show-Status' -Quiet } | Select-Object -First 1; if($m){ & $m.FullName } else { exit 1 }"
set "EXIT_CODE=%ERRORLEVEL%"
echo.
if not "%EXIT_CODE%"=="0" echo Program exited with code %EXIT_CODE%.
pause
exit /b %EXIT_CODE%
