@echo off
title Server Website MA Ihya As-Sunnah Singkut
cd /d "%~dp0"
echo ========================================================
echo  Menjalankan Server MA Ihya As-Sunnah Singkut (Port 3000)
echo ========================================================
echo.
echo Website dapat diakses di:
echo - Browser: http://localhost:3000
echo - Admin CMS: http://localhost:3000/admin
echo.
npm run start -- -p 3000
pause
