@echo off
echo 🚀 Instalando dependencias do projeto de testes automatizados...
echo.

echo 📦 Instalando dependencias da API...
cd todo-api-cypress
call npm install
if %errorlevel% neq 0 (
    echo ❌ Erro ao instalar dependencias da API
    pause
    exit /b 1
)
echo ✅ Dependencias da API instaladas com sucesso!
echo.

echo 📦 Instalando dependencias do Frontend...
cd ..\todo-frontend-cypress
call npm install
if %errorlevel% neq 0 (
    echo ❌ Erro ao instalar dependencias do Frontend
    pause
    exit /b 1
)
echo ✅ Dependencias do Frontend instaladas com sucesso!
echo.

echo 🎉 Todas as dependencias foram instaladas com sucesso!
echo.
echo 📋 Proximos passos:
echo 1. Execute: start-servers.bat (para iniciar os servidores)
echo 2. Execute: run-tests.bat (para executar os testes)
echo.
pause
