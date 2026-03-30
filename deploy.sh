#!/bin/bash

# StudentFlow - Automated Deployment Setup Script
# This script prepares your app for deployment to Vercel

echo "🚀 StudentFlow Deployment Setup"
echo "================================"

# Generate JWT Secret
JWT_SECRET=$(openssl rand -base64 32)

echo ""
echo "✅ Generated JWT_SECRET:"
echo "$JWT_SECRET"
echo ""
echo "📝 Save this in your Vercel environment variables as 'JWT_SECRET'"

# Show git status
echo ""
echo "📦 Git repository status:"
git log --oneline -1
echo ""

echo "✅ Your code is ready!"
echo ""
echo "📋 Next steps:"
echo "1. Create GitHub repo at: https://github.com/new"
echo "2. Run these commands:"
echo "   git branch -M main"
echo "   git remote add origin https://github.com/R0b1n773/<REPO_NAME>.git"
echo "   git push -u origin main"
echo ""
echo "3. Set up PostgreSQL database at Railway.app"
echo "4. Deploy on Vercel.com"
echo ""
echo "📖 See DEPLOYMENT.md for detailed instructions"
