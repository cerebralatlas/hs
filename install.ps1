Write-Host "Installing hs..."

# 检查 Bun
if (-not (Get-Command bun -ErrorAction SilentlyContinue)) {
    Write-Host "Bun not found. Installing Bun..."
    powershell -c "irm bun.sh/install.ps1 | iex"
}

# 全局安装
bun add -g hs

Write-Host "✓ hs installed successfully!"
Write-Host "Run 'hs --help' to get started."
