@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo [1/3] generating pages...
node build.mjs
if errorlevel 1 (
    echo [FAILED] build error
    pause
    exit /b 1
)

git add -A
git diff --cached --quiet
if %errorlevel%==0 (
    echo.
    echo No changes since last publish, nothing to do.
    pause
    exit /b 0
)

echo [2/3] committing...
git -c user.name=clehj -c user.email=2042704057@qq.com commit -q -m "update posts"
if errorlevel 1 (
    echo [FAILED] commit error
    pause
    exit /b 1
)

echo [3/3] pushing to GitHub...
git push origin main
if errorlevel 1 (
    echo [FAILED] push error - check network
    pause
    exit /b 1
)

echo.
echo [OK] published. GitHub Pages needs ~30 seconds to rebuild.
start "" https://clehj.github.io/blog/
pause
