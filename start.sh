#!/usr/bin/env bash
# Script de inicialização rápida para o projeto MR.PIZZA
set -e

echo "📦 Instalando dependências..."
npm install

echo "🚀 Iniciando servidor de desenvolvimento..."
npm run dev
