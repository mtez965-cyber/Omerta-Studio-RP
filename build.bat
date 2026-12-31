@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js n'est pas installe. Installez la version LTS depuis https://nodejs.org/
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
echo Creation de la version de production...
call npm run build
if errorlevel 1 (
  echo Le build a echoue. Lisez les erreurs ci-dessus.
  pause
  exit /b 1
)
echo Termine. Le site deployable se trouve dans le dossier dist.
pause
