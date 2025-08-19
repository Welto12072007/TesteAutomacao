@echo off
echo 🧪 Executando testes automatizados...
echo.

:menu
echo Escolha o tipo de teste:
echo 1. Testes do Frontend (Visual - Cypress UI)
echo 2. Testes do Frontend (Headless)
echo 3. Testes da API (Visual - Cypress UI)
echo 4. Testes da API (Headless)
echo 5. Todos os testes (Headless)
echo 0. Sair
echo.
set /p choice="Digite sua escolha (0-5): "

if "%choice%"=="1" goto frontend_visual
if "%choice%"=="2" goto frontend_headless
if "%choice%"=="3" goto api_visual
if "%choice%"=="4" goto api_headless
if "%choice%"=="5" goto all_tests
if "%choice%"=="0" goto end
goto menu

:frontend_visual
echo 🎭 Abrindo testes do Frontend no modo visual...
cd todo-frontend-cypress
start cmd /k "npx cypress open"
goto menu

:frontend_headless
echo 🏃 Executando testes do Frontend no modo headless...
cd todo-frontend-cypress
npx cypress run
cd ..
pause
goto menu

:api_visual
echo 🎭 Abrindo testes da API no modo visual...
cd todo-api-cypress
start cmd /k "npx cypress open"
goto menu

:api_headless
echo 🏃 Executando testes da API no modo headless...
cd todo-api-cypress
npx cypress run
cd ..
pause
goto menu

:all_tests
echo 🏃 Executando todos os testes no modo headless...
echo.
echo 📋 Executando testes da API...
cd todo-api-cypress
npx cypress run
echo.
echo 📋 Executando testes do Frontend...
cd ..\todo-frontend-cypress
npx cypress run
cd ..
echo.
echo ✅ Todos os testes executados!
pause
goto menu

:end
echo 👋 Saindo...
exit /b 0
