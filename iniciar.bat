@echo off
echo ===================================
echo   Diario de Bordo PWA - Iniciar
echo ===================================
echo.
echo Verificando Python...
echo.

python --version >nul 2>&1
if errorlevel 1 (
    echo [ERRO] Python nao encontrado!
    echo.
    echo Por favor, escolha uma alternativa:
    echo 1. Instale Python: https://www.python.org/downloads/
    echo 2. Use o arquivo "iniciar-node.bat" se tiver Node.js instalado
    echo 3. Abra index.html diretamente no Chrome ^(modo limitado^)
    echo 4. Use Live Server no VS Code
    echo.
    pause
    exit /b 1
)

echo Python encontrado! Iniciando servidor...
echo.
echo ========================================
echo   SERVIDOR RODANDO!
echo ========================================
echo.
echo Acesse no Chrome: http://localhost:8000
echo.
echo Pressione Ctrl+C para parar o servidor
echo ========================================
echo.

python -m http.server 8000
