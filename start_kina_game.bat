@echo off
cd /d "%~dp0"
echo Starting Kina's Snack Time Game...
echo Installing requirements (if needed)...
pip install flask
echo.
echo Launching the game...
start http://127.0.0.1:5555
python app.py
pause
