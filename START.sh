#!/bin/bash
# Script para iniciar Despensa Inteligente no macOS/Linux

echo "Limpando cache..."
rm -rf .expo 2>/dev/null
rm -rf node_modules/.cache 2>/dev/null

echo ""
echo "========================================"
echo "Iniciando Despensa Inteligente..."
echo "========================================"
echo ""

# Tenta porta 19001 automaticamente
export EXPO_PORT=19001

# Inicia Expo
yarn start

# Se sair, pede para pressionar uma tecla
echo ""
read -p "Pressione Enter para sair..."
