@echo off
chcp 65001 >nul
cd /d %~dp0
"C:\Users\jiangjianbin\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" "%~dp0generate-data.cjs"
git add -A
git commit -m "sync: update resources" 2>nul
git push origin main
echo.
echo [完成] 已同步到 GitHub，约 1 分钟后网站上生效。
pause