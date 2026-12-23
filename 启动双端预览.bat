@echo off
setlocal
cd /d "%~dp0"
set "PREVIEW_PAGE=%~1"
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop'; $root=(Get-Location).Path; $pkg=Get-ChildItem -LiteralPath $root -Filter package.json -Recurse -Depth 2 -ErrorAction SilentlyContinue | Where-Object { $_.FullName -notmatch '[\\/]node_modules[\\/]' -and (Get-Content -Raw -LiteralPath $_.FullName) -match 'album-archive-dual-preview' } | Select-Object -First 1; if(-not $pkg){ Write-Host '[Error] Preview tool not found.'; exit 2 }; $dir=$pkg.Directory.FullName; Set-Location -LiteralPath $dir; if(-not (Test-Path -LiteralPath (Join-Path $dir 'node_modules\\browser-sync\\package.json'))){ Write-Host '[Setup] Installing local preview dependencies...'; & npm.cmd ci --no-audit --no-fund --cache '.npm-cache'; if($LASTEXITCODE -ne 0){ exit $LASTEXITCODE } }; & node (Join-Path $dir 'start-preview.js') $env:PREVIEW_PAGE; exit $LASTEXITCODE"
set "EXIT_CODE=%ERRORLEVEL%"
if not "%EXIT_CODE%"=="0" (
  echo.
  echo Preview tool exited with code %EXIT_CODE%.
  pause
)
exit /b %EXIT_CODE%
