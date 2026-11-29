@echo off
chcp 65001 >nul
cd /d "%~dp0"
node build.mjs
if errorlevel 1 (echo [失败] 生成出错 & pause & exit /b 1)
echo.
echo 生成好了，双击 docs\index.html 看效果。
start "" "docs\index.html"
pause