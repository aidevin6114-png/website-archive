# Automated GitHub Repository Setup Script
# This script helps you push your local repository to GitHub

Write-Host "=== GitHub Repository Setup ===" -ForegroundColor Cyan
Write-Host ""

# Check if git is initialized
if (-not (Test-Path ".git")) {
    Write-Host "Git is not initialized. Initializing now..." -ForegroundColor Yellow
    git init
}

# Check if there are changes to commit
$status = git status --porcelain
if ($status) {
    Write-Host "Found uncommitted changes. Committing..." -ForegroundColor Yellow
    git add .
    git commit -m "Automated commit: Setting up GitHub repository"
}

# Ask for GitHub username
$username = Read-Host "Enter your GitHub username"

if ([string]::IsNullOrWhiteSpace($username)) {
    Write-Host "Username cannot be empty. Exiting." -ForegroundColor Red
    exit 1
}

# Repository name
$repoName = "website-archive"

# Construct GitHub URL
$githubUrl = "https://github.com/$username/$repoName.git"

Write-Host ""
Write-Host "=== Step 1: Create GitHub Repository ===" -ForegroundColor Cyan
Write-Host "Please follow these steps:"
Write-Host "1. Go to: https://github.com/new"
Write-Host "2. Repository name: $repoName"
Write-Host "3. Make it Public"
Write-Host "4. Do NOT initialize with README"
Write-Host "5. Click 'Create repository'"
Write-Host ""
$continue = Read-Host "Press Enter once you've created the repository (or type 'skip' to continue)"

if ($continue -eq "skip") {
    Write-Host "Skipping repository creation check..." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=== Step 2: Configure Git Remote ===" -ForegroundColor Cyan

# Check if remote already exists
$remotes = git remote
if ($remotes -match "origin") {
    Write-Host "Remote 'origin' already exists. Updating..." -ForegroundColor Yellow
    git remote set-url origin $githubUrl
} else {
    Write-Host "Adding remote 'origin'..." -ForegroundColor Green
    git remote add origin $githubUrl
}

Write-Host "Remote URL: $githubUrl" -ForegroundColor Green

Write-Host ""
Write-Host "=== Step 3: Prepare for Push ===" -ForegroundColor Cyan

# Rename branch to main if needed
$currentBranch = git branch --show-current
if ($currentBranch -ne "main") {
    Write-Host "Renaming branch to 'main'..." -ForegroundColor Yellow
    git branch -M main
}

Write-Host ""
Write-Host "=== Step 4: Push to GitHub ===" -ForegroundColor Cyan
Write-Host "Attempting to push to GitHub..." -ForegroundColor Yellow
Write-Host ""
Write-Host "NOTE: You may be prompted for GitHub credentials." -ForegroundColor Yellow
Write-Host "For password, use your GitHub Personal Access Token, not your account password." -ForegroundColor Yellow
Write-Host "Get token here: https://github.com/settings/tokens" -ForegroundColor Yellow
Write-Host ""

try {
    git push -u origin main
    Write-Host ""
    Write-Host "=== Success! ===" -ForegroundColor Green
    Write-Host "Your repository has been pushed to GitHub!" -ForegroundColor Green
    Write-Host "View it at: https://github.com/$username/$repoName" -ForegroundColor Cyan
} catch {
    Write-Host ""
    Write-Host "=== Push Failed ===" -ForegroundColor Red
    Write-Host "Error: $_" -ForegroundColor Red
    Write-Host ""
    Write-Host "Troubleshooting tips:" -ForegroundColor Yellow
    Write-Host "1. Make sure you created the repository on GitHub" -ForegroundColor Yellow
    Write-Host "2. Check your username is correct" -ForegroundColor Yellow
    Write-Host "3. Ensure you have a Personal Access Token with 'repo' permissions" -ForegroundColor Yellow
    Write-Host "4. Try running: git push -u origin main" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")