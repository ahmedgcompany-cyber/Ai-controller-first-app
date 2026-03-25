# Sample AI Agent Launcher for PowerShell

Write-Host "`n" -ForegroundColor Green
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "SAMPLE AI AGENT LAUNCHER" -ForegroundColor Cyan
Write-Host "===============================================`n" -ForegroundColor Cyan

# Check if Python is installed
try {
    python --version | Out-Null
    Write-Host "[OK] Python found" -ForegroundColor Green
} catch {
    Write-Host "[ERROR] Python not found. Please install from https://www.python.org/downloads/" -ForegroundColor Red
    exit 1
}

# Install Flask if not present
Write-Host "`nChecking Flask installation..." -ForegroundColor Yellow
python -c "import flask" 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Installing Flask..." -ForegroundColor Yellow
    python -m pip install flask
}

Write-Host "[OK] Flask ready`n" -ForegroundColor Green

# Start the agent
Write-Host "Starting Sample AI Agent..." -ForegroundColor Green
Write-Host "=" * 60 -ForegroundColor Green
python sample_agent.py

pause
