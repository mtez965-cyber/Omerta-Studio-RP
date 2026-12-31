@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js n'est pas installe.
  echo Installez la version LTS depuis https://nodejs.org/ puis relancez start.bat.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installation des dependances...
  call npm install
  if errorlevel 1 (
    echo Echec de npm install. Verifiez votre connexion Internet.
    pause
    exit /b 1
  )
)
echo Demarrage de OMERTA STUDIO RP...
call npm run dev -- --open
pause
