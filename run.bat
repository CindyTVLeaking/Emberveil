@echo off
title Emberveil - Action RPG
cd /d "%~dp0"

echo ========================================
echo   EMBERVEIL - Action RPG
echo   Version 2.7.0
echo ========================================
echo.

REM Check if index.html exists
if not exist "index.html" (
    echo ERROR: index.html not found!
    echo Please ensure you are in the game directory.
    pause
    exit /b 1
)

echo Starting Emberveil...
echo.
echo Opening game in your default browser.
echo Press Ctrl+C to stop.
echo.

REM Open directly in browser (no server needed for single-player)
start "" "index.html"

echo.
echo Game should be running in your browser.
echo To play with multiplayer, run: node server\serve.js
echo.
pause
