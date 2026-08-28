# Automated GitHub Setup - Part 2 (Push to GitHub)
Write-Host "=== GitHub Push Configuration ===" -ForegroundColor Cyan

# Ensure we're in the right directory
Set-Location "C:\Users\santo\website-archive"

# Get GitHub username
$username = Read-Host "Enter your GitHub username"
if ([string]::IsNullOrWhiteSpace($username)) {
    Write-Host "Username cannot be empty." -ForegroundColor Red
    exit 1
}

$repoName = "website-archive"
$githubUrl = "https://github.com/$username/$repoName.git"

Write-Host ""
Write-Host "Configuring remote..." -ForegroundColor Green

# Check if remote exists and update or add it
$remotes = git remote
if ($remotes -match "origin") {
    git remote set-url origin $githubUrl
    Write-Host "Updated remote URL" -ForegroundColor Green
} else {
    git remote add origin $githubUrl
    Write-Host "Added remote" -ForegroundColor Green
}

Write-Host "Remote URL: $githubUrl" -ForegroundColor Cyan
Write-Host ""
Write-Host "=== Pushing to GitHub ===" -ForegroundColor Cyan
Write-Host "NOTE: You may need to authenticate with GitHub." -ForegroundColor Yellow
Write-Host "For password, use your Personal Access Token, not your account password." -ForegroundColor Yellow
Write-Host "Get token: https://github.com/settings/tokens" -ForegroundColor Yellow
Write-Host ""

try {
    git push -u origin main
    Write-Host ""
    Write-Host "=== SUCCESS! ===" -ForegroundColor Green
    Write-Host "Repository pushed successfully!" -ForegroundColor Green
    Write-Host "View at: https://github.com/$username/$repoName" -ForegroundColor Cyan
} catch {
    Write-Host ""
    Write-Host "=== PUSH FAILED ===" -ForegroundColor Red
    Write-Host "Check:" -ForegroundColor Yellow
    Write-Host "1. Repository exists on GitHub" -ForegroundColor Yellow
    Write-Host "2. Username is correct" -ForegroundColor Yellow
    Write-Host "3. You have valid GitHub credentials" -ForegroundColor Yellow
    Write-Host "4. Your Personal Access Token has 'repo' permissions" -ForegroundColor Yellow
}