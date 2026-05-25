@echo off
echo Starting RefuGuide...

start "Backend" cmd /k "cd /d C:\Users\hp\refuguidee && node server.js"
timeout /t 3 /nobreak >nul
start "Frontend" cmd /k "cd /d C:\Users\hp\refuguidee\frontend && npm run dev"
timeout /t 4 /nobreak >nul
start http://localhost:5173

echo Done! Both servers are running.
