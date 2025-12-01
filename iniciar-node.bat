@echo off
echo ===================================
echo   Diario de Bordo - Node.js
echo ===================================
echo.

where node >nul 2>&1
if errorlevel 1 (
    echo [ERRO] Node.js nao encontrado!
    echo Instale em: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo Verificando http-server...
echo.

where http-server >nul 2>&1
if errorlevel 1 (
    echo Instalando http-server...
    call npm install -g http-server
)

echo.
echo ========================================
echo   SERVIDOR RODANDO!
echo ========================================
echo.
echo Acesse no Chrome: http://localhost:8000
echo.
echo Pressione Ctrl+C para parar
echo ========================================
echo.

http-server -p 8000 -c-1
