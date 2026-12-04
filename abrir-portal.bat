@echo off
title Salao de Jogos - Servidor Local
echo Iniciando o Salao de Jogos em http://localhost:8080/ ...
start "" "http://localhost:8080/"
powershell -NoLogo -NoExit -ExecutionPolicy Bypass -File "%~dp0servir-local.ps1"
