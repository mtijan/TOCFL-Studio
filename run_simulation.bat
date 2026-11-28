@echo off
title TOCFL Interactive Web Suite
echo =========================================================================
echo  Starting TOCFL Interactive Web Suite...
echo =========================================================================
python "%~dp0run_simulation.py" %*
set "TOCFL_EXIT_CODE=%ERRORLEVEL%"
pause
exit /b %TOCFL_EXIT_CODE%
