@echo off
echo ===================================
echo   Diario de Bordo - PHP
echo ===================================
echo.

where php >nul 2>&1
if errorlevel 1 (
    echo [ERRO] PHP nao encontrado!
    echo.
    pause
    exit /b 1
)

echo ========================================
echo   SERVIDOR RODANDO!
echo ========================================
echo.
echo Acesse no Chrome: http://localhost:8000
echo.
echo Pressione Ctrl+C para parar
echo ========================================
echo.

php -S localhost:8000
