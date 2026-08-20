@echo off
echo Starting IntelliScale...

REM Backend
start cmd /k "cd backend && uvicorn main:app --reload"

REM Simulator
start cmd /k "cd simulator && python simulator.py"

REM Frontend
start cmd /k "cd frontend && npm start"
