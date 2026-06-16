@echo off
chcp 65001 >nul
echo ============================
echo   AI-Image - ???????
echo ============================
echo.
cd /d "C:\Users\Admin\Documents\New project\ai-image"
echo ????????...
echo ?????: http://localhost:3000
echo.
call npx next dev -p 3000
pause
