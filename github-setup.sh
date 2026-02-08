#!/bin/bash

echo "=== GitHub Repository Setup ==="
echo ""

# Get GitHub username
read -p "Enter your GitHub username: " username

# Get repository name (default to netflix-clone)
read -p "Enter repository name (default: netflix-clone): " repo_name
repo_name=${repo_name:-netflix-clone}

echo ""
echo "Setting up remote repository..."
echo ""

# Remove existing origin if it exists
git remote remove origin 2>/dev/null

# Add new remote
git remote add origin https://github.com/$username/$repo_name.git

echo "Remote added: https://github.com/$username/$repo_name.git"
echo ""

# Check if repository exists by trying to fetch
echo "Testing connection..."
if git ls-remote --heads origin &>/dev/null; then
    echo "Repository exists! Pushing code..."
    git push -u origin main
else
    echo "Repository doesn't exist or authentication failed."
    echo ""
    echo "Please follow these steps:"
    echo "1. Create a new repository on GitHub named '$repo_name'"
    echo "2. Make sure it's empty (no README, no .gitignore)"
    echo "3. Try pushing again with: git push -u origin main"
    echo ""
    echo "If you get authentication errors, you may need to:"
    echo "- Use a Personal Access Token instead of password"
    echo "- Or set up SSH keys"
    echo ""
    echo "For Personal Access Token:"
    echo "1. Go to GitHub Settings > Developer settings > Personal access tokens"
    echo "2. Generate new token with 'repo' permissions"
    echo "3. Use token as password when prompted"
fi

echo ""
echo "Current remotes:"
git remote -v