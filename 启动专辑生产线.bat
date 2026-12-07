@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"
title 唱片档案 · 自动生产线
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\album-interactive.ps1"
set "EXIT_CODE=%ERRORLEVEL%"
echo.
if not "%EXIT_CODE%"=="0" echo 程序结束，退出码：%EXIT_CODE%
pause
exit /b %EXIT_CODE%
