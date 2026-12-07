@echo off
title Custom RPC
cd /d "%~dp0"
if not exist node_modules call npm install --silent
node rpc.js
pause
