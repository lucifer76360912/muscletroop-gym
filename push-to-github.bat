@echo off
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~dp0"
title OCTANE WELLNESS CLUB - Push to GitHub

echo ========================================================
echo   OCTANE WELLNESS CLUB - GitHub Repo Sync ^& Push
echo ========================================================
echo.

:: Locate GitHub CLI (gh)
set "GH_CMD=gh"
where gh >nul 2>&1
if errorlevel 1 (
  if exist "%ProgramFiles%\GitHub CLI\gh.exe" (
    set "GH_CMD=%ProgramFiles%\GitHub CLI\gh.exe"
  ) else if exist "%LocalAppData%\Programs\GitHub CLI\gh.exe" (
    set "GH_CMD=%LocalAppData%\Programs\GitHub CLI\gh.exe"
  ) else (
    echo [ERROR] GitHub CLI ^(gh^) was not found.
    echo Install it with: winget install --id GitHub.cli -e
    pause
    exit /b 1
  )
)

:: Determine project/repository name from package.json (fallback: muscletroop-gym)
set "REPO_NAME=octane-wellness-club"
for /f "usebackq delims=" %%N in (`node -p "require('./package.json').name" 2^>nul`) do set "REPO_NAME=%%N"

:: Sign in via browser if not authenticated with GitHub CLI
"%GH_CMD%" auth status >nul 2>&1
if errorlevel 1 (
  echo Opening your browser to sign in to GitHub...
  "%GH_CMD%" auth login -h github.com -p https -w
  if errorlevel 1 (
    echo [ERROR] GitHub sign-in failed or was cancelled.
    pause
    exit /b 1
  )
)

:: Configure Git to use the GitHub CLI browser session
"%GH_CMD%" auth setup-git >nul 2>&1

:: Fetch signed-in GitHub username
set "GH_USER="
for /f "usebackq delims=" %%U in (`"%GH_CMD%" api user --jq .login 2^>nul`) do set "GH_USER=%%U"
if not defined GH_USER (
  echo [ERROR] Could not read your GitHub username. Try running: gh auth login
  pause
  exit /b 1
)
echo Signed in to GitHub as: %GH_USER%
echo Target repository:      %GH_USER%/%REPO_NAME%
echo.

:: Initialize local Git repository if not already initialized
if not exist ".git" (
  echo Initializing Git repository...
  git init -b main
  if errorlevel 1 (
    echo [ERROR] git init failed.
    pause
    exit /b 1
  )
)

:: Ensure local Git author identity is configured
set "GIT_NAME="
for /f "usebackq delims=" %%A in (`git config user.name 2^>nul`) do set "GIT_NAME=%%A"
if not defined GIT_NAME (
  git config user.name "%GH_USER%"
)

set "GIT_EMAIL="
for /f "usebackq delims=" %%E in (`git config user.email 2^>nul`) do set "GIT_EMAIL=%%E"
if not defined GIT_EMAIL (
  set "GH_ID="
  for /f "usebackq delims=" %%I in (`"%GH_CMD%" api user --jq .id 2^>nul`) do set "GH_ID=%%I"
  if defined GH_ID (
    git config user.email "!GH_ID!+%GH_USER%@users.noreply.github.com"
  ) else (
    git config user.email "%GH_USER%@users.noreply.github.com"
  )
)

git branch -M main >nul 2>&1

:: Stage all tracked/untracked project files (node_modules & dist ignored via .gitignore)
echo Staging project files...
git add -A
if errorlevel 1 (
  echo [ERROR] git add failed.
  pause
  exit /b 1
)

:: Create initial commit or commit only new/modified files
git rev-parse --verify HEAD >nul 2>&1
if errorlevel 1 (
  echo Creating initial commit...
  git commit -m "Initial commit: %REPO_NAME%"
  if errorlevel 1 (
    echo [ERROR] Initial commit failed.
    pause
    exit /b 1
  )
) else (
  git diff --cached --quiet
  if errorlevel 1 (
    echo Committing updated files...
    git commit -m "Update %REPO_NAME%"
    if errorlevel 1 (
      echo [ERROR] Commit failed.
      pause
      exit /b 1
    )
  ) else (
    echo No new file changes to commit.
  )
)

:: Create GitHub repo if missing, otherwise push incremental changes only
"%GH_CMD%" repo view "%GH_USER%/%REPO_NAME%" >nul 2>&1
if errorlevel 1 (
  echo Creating GitHub repository "%GH_USER%/%REPO_NAME%" and pushing...
  "%GH_CMD%" repo create "%REPO_NAME%" --public --source=. --remote=origin --push
  if errorlevel 1 (
    echo [ERROR] Failed to create or push repository.
    pause
    exit /b 1
  )
) else (
  set "REMOTE_URL=https://github.com/%GH_USER%/%REPO_NAME%.git"
  git remote get-url origin >nul 2>&1
  if errorlevel 1 (
    git remote add origin "!REMOTE_URL!"
  ) else (
    git remote set-url origin "!REMOTE_URL!"
  )
  echo Pushing incremental updates to "!REMOTE_URL!"...
  git push -u origin main
  if errorlevel 1 (
    echo [ERROR] git push failed.
    pause
    exit /b 1
  )
)

echo.
echo ========================================================
echo   Done! Repo URL: https://github.com/%GH_USER%/%REPO_NAME%
echo ========================================================
echo.
pause
