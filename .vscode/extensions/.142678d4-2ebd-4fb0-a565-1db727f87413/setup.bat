@echo off
setlocal

:: Function to check if Python 3.9 is installed
:check_python_installed
where py >nul 2>nul
if %errorlevel% equ 0 (
    echo Python is already installed.
    goto :install_treesitter
) else (
    echo Installing Python...
    call :install_python
)

:: Function to install Python on Windows
:install_python
curl -o python_installer.exe https://www.python.org/ftp/python/3.9.0/python-3.9.0-amd64.exe
python_installer.exe /quiet InstallAllUsers=1 PrependPath=1
if %errorlevel% equ 0 (
    echo Python has been successfully installed.
    goto :install_treesitter
) else (
    echo Failed to install Python. Please install Python manually from https://www.python.org/downloads/
)
goto :eof

:: Function to install Tree-sitter for Python
:install_treesitter
echo Installing Tree-sitter for Python...
py -m pip install -r server/requirements.txt
cd server
py -m bot
if %errorlevel% equ 0 (
    echo Tree-sitter for Python has been successfully installed.
) else (
    echo Failed to install Tree-sitter for Python. Please install it manually using 'pip install treesitter'.
)
goto :eof

:: Main Script
call :check_python_installed