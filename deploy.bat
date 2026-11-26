@echo off
rem Deploy the kimbbob.xyz landing page to Cloudflare Workers.
rem Uses the wrangler already installed in ..\Recruit-01 (no download).
setlocal
cd /d "%~dp0"
set "PATH=%~dp0..\node-v26.13.1-win-x64;%PATH%"
call "%~dp0..\Recruit-01\node_modules\.bin\wrangler.cmd" deploy
if errorlevel 1 (echo. & echo FAILED - send this screen to Claude.) else (echo. & echo OK - open https://kimbbob.xyz)
pause
