@echo off
echo 🚀 Iniciando servidores...
echo.

echo 🔧 Iniciando API na porta 3000...
start "API Server" cmd /k "cd todo-api-cypress && npm start"
timeout /t 3 /nobreak >nul

echo 🌐 Iniciando Frontend na porta 5500...
start "Frontend Server" cmd /k "cd todo-frontend-cypress && npm start"
timeout /t 3 /nobreak >nul

echo.
echo ✅ Servidores iniciados!
echo 📋 URLs disponíveis:
echo   - Frontend: http://localhost:5500
echo   - API: http://localhost:3000
echo.
echo 💡 Para executar os testes, use: run-tests.bat
pause
