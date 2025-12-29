#!/bin/bash
set -e

echo "Installing hs..."

# 检查 Bun
if ! command -v bun &> /dev/null; then
    echo "Bun not found. Installing Bun..."
    curl -fsSL https://bun.sh/install | bash
    export PATH="$HOME/.bun/bin:$PATH"
fi

# 全局安装
bun add -g hs

echo "✓ hs installed successfully!"
echo "Run 'hs --help' to get started."
