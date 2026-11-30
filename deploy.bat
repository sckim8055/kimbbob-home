@echo off
rem Deploy the kimbbob.xyz landing page to Cloudflare Workers.
rem Uses this folder's own wrangler (package.json). First run installs it (npm ci).
setlocal
cd /d "%~dp0"
set "NODEDIR=%~dp0..\node-v26.13.1-win-x64"
if exist "%NODEDIR%\node.exe" set "PATH=%NODEDIR%;%PATH%"
where npm >nul 2>nul || (echo FAILED - node/npm not found. Expected: %NODEDIR% & pause & exit /b 1)
if not exist "node_modules\.bin\wrangler.cmd" (
  echo Installing wrangler into this folder - first time only...
  call npm ci --no-audit --no-fund
  if errorlevel 1 (echo. & echo FAILED - npm ci. Send this screen to Claude. & pause & exit /b 1)
)
call "node_modules\.bin\wrangler.cmd" deploy
if errorlevel 1 (echo. & echo FAILED - send this screen to Claude.) else (echo. & echo OK - open https://kimbbob.xyz)
pause
