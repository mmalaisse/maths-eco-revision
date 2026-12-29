@echo off
title Maths pour l economie
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js est necessaire : https://nodejs.org & pause & exit /b 1)
rem Demarre l'IA locale si Ollama est installe et pas encore lance.
where ollama >nul 2>nul && (tasklist /fi "imagename eq ollama.exe" | find /i "ollama.exe" >nul || start "IA locale" /min ollama serve)
node outils\serveur.mjs --ouvrir
pause
