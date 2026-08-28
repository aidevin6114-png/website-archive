# Automated GitHub Setup - Part 1 (Local Git Configuration)
Write-Host "=== Local Git Configuration ===" -ForegroundColor Cyan

# Ensure we're in the right directory
Set-Location "C:\Users\santo\website-archive"

# Stage all files
Write-Host "Staging files..." -ForegroundColor Green
git add .

# Commit if needed
$status = git status --porcelain
if ($status) {
    Write-Host "Committing changes..." -ForegroundColor Green
    git commit -m "Ready for GitHub push"
}

# Ensure branch is named main
$currentBranch = git branch --show-current
if ($currentBranch -ne "main") {
    Write-Host "Renaming branch to main..." -ForegroundColor Green
    git branch -M main
}

Write-Host ""
Write-Host "=== Local Git Ready ===" -ForegroundColor Green
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Create repository at: https://github.com/new" -ForegroundColor Yellow
Write-Host "2. Name it: website-archive" -ForegroundColor Yellow
Write-Host "3. Make it Public" -ForegroundColor Yellow
Write-Host "4. Then run the second script to push" -ForegroundColor Yellow