@echo off
REM Script para iniciar Despensa Inteligente
REM Limpa cache e inicia o Expo

echo Limpando cache...
rmdir /s /q .expo 2>nul
rmdir /s /q node_modules\.cache 2>nul

echo.
echo ========================================
echo Iniciando Despensa Inteligente...
echo ========================================
echo.

REM Tenta porta 19001 automaticamente
set EXPO_PORT=19001

REM Inicia Expo
call yarn start

REM Se sair, pede para pressionar uma tecla
echo.
pause
