@echo off
cd /d "%~dp0"
echo Memulakan Pelayan Web Tempatan Syarah Usul 20 (http://localhost:8080)...
start http://localhost:8080
python -m http.server 8080
