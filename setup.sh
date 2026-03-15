#!/bin/bash

# Job Portal Website - Complete Setup Script
# This script automates the initial setup process

echo "=========================================="
echo "Job Portal Website - Setup Script"
echo "=========================================="
echo ""

# Check if Node.js is installed
echo "Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it first."
    echo "Download from: https://nodejs.org/"
    exit 1
fi
echo "✓ Node.js version: $(node --version)"

# Check if npm is installed
echo "Checking npm installation..."
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    exit 1
fi
echo "✓ npm version: $(npm --version)"

# Install dependencies
echo ""
echo "Installing dependencies..."
npm install
if [ $? -eq 0 ]; then
    echo "✓ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Create .env file if it doesn't exist
echo ""
echo "Setting up environment variables..."
if [ ! -f .env ]; then
    echo "Creating .env file..."
    cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/job-portal
JWT_SECRET=your_super_secret_key_change_this_in_production
NODE_ENV=development
EOF
    echo "✓ .env file created. Please update MONGODB_URI with your database connection string."
else
    echo "✓ .env file already exists"
fi

# Memory warning for Windows users
echo ""
echo "=========================================="
echo "Setup Complete!"
echo "=========================================="
echo ""
echo "Next steps:"
echo "1. Update your .env file with MongoDB connection string"
echo "2. Start MongoDB (if using local database)"
echo "3. Run: npm run dev (for development)"
echo "4. Open: http://localhost:5000"
echo ""
echo "For more information, read:"
echo "  - README.md (full documentation)"
echo "  - QUICKSTART.md (quick setup guide)"
echo ""
