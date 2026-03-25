@echo off
REM Sample AI Agent Launcher
REM This script installs Flask if needed and runs the sample agent

echo.
echo ===============================================
echo SAMPLE AI AGENT LAUNCHER
echo ===============================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python from https://www.python.org/downloads/
    pause
    exit /b 1
)

echo [OK] Python found
echo.

REM Check if Flask is installed, if not install it
python -c "import flask" >nul 2>&1
if errorlevel 1 (
    echo Installing Flask...
    python -m pip install flask
)

echo [OK] Flask ready
echo.

REM Start the agent
echo Starting Sample AI Agent...
echo.
python sample_agent.py

pause
