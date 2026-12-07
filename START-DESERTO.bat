@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is not installed. Install Node.js 20 or newer, then retry.& pause & exit /b 1)
if not exist "backend\.env" (
  echo backend\.env is missing. Run configure-atlas.ps1 first.
  pause
  exit /b 1
)
if not exist "backend\node_modules" (
  echo Installing backend dependencies...
  pushd backend
  call npm install
  if errorlevel 1 (popd & pause & exit /b 1)
  popd
)
if not exist "node_modules\vite" (
  echo Installing frontend dependencies...
  call npm install
  if errorlevel 1 (pause & exit /b 1)
)
start "DESERTO Backend" cmd /k "cd /d ""%~dp0backend"" && npm run dev"
start "DESERTO Frontend" cmd /k "cd /d ""%~dp0"" && npm run dev"
echo DESERTO is starting. Check the two terminal windows for startup errors.
echo Verify database: http://localhost:5000/api/health
pause
