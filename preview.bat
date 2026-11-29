@echo off
chcp 65001 >nul
cd /d "%~dp0"
node build.mjs
echo.
echo 本地预览：http://127.0.0.1:8080
echo 关掉这个窗口就停止。
start "" http://127.0.0.1:8080
python -m http.server 8080 --directory dist