#!/bin/bash
set -e

# Script to replace etheriatimes, etheriatimes, and discord references with etheriatimes

REPO_ROOT="/home/liam/Bureau/enterprise/etheriatimes"
cd "$REPO_ROOT"

echo "Starting replacements..."
echo ""

# Function to replace in files
replace_in_files() {
    local pattern=$1
    local replacement=$2
    local file_pattern=$3
    local description=$4
    
    echo "Replacing: $description"
    echo "Pattern: $pattern -> $replacement"
    
    # Find all files matching the pattern, excluding node_modules and .git
    find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" -o -name "*.json" -o -name "*.md" -o -name "*.yaml" -o -name "*.yml" -o -name "*.txt" -o -name "*.html" -o -name "*.css" \) \
        ! -path "./node_modules/*" \
        ! -path "./.git/*" \
        ! -path "./.pnpm-store/*" \
        ! -path "*/node_modules/*" \
        -exec grep -l "$pattern" {} + | while read -r file; do
        echo "  Processing: $file"
        sed -i "s/$pattern/$replacement/g" "$file"
    done
    
    echo "Completed: $description"
    echo ""
}

# Step 1: Replace etheriatimes (case-insensitive)
echo "=== Step 1: Replacing etheriatimes ==="
find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" -o -name "*.json" -o -name "*.md" -o -name "*.yaml" -o -name "*.yml" -o -name "*.txt" -o -name "*.html" -o -name "*.css" \) \
    ! -path "./node_modules/*" \
    ! -path "./.git/*" \
    ! -path "./.pnpm-store/*" \
    -exec grep -l "etheriatimes" {} + | while read -r file; do
    echo "  Processing: $file"
    sed -i 's/etheriatimes/etheriatimes/gi' "$file"
done

echo "Step 1 completed"
echo ""

# Step 2: Replace Etheriatimes (with space)
echo "=== Step 2: Replacing Etheriatimes ==="
find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" -o -name "*.json" -o -name "*.md" -o -name "*.yaml" -o -name "*.yml" -o -name "*.txt" -o -name "*.html" -o -name "*.css" \) \
    ! -path "./node_modules/*" \
    ! -path "./.git/*" \
    ! -path "./.pnpm-store/*" \
    -exec grep -l "Etheriatimes" {} + | while read -r file; do
    echo "  Processing: $file"
    sed -i 's/Etheriatimes/Etheriatimes/g' "$file"
done

echo "Step 2 completed"
echo ""

# Step 3: Replace etheriatimes (case-insensitive)
echo "=== Step 3: Replacing etheriatimes ==="
find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" -o -name "*.json" -o -name "*.md" -o -name "*.yaml" -o -name="*.yml" -o -name "*.txt" -o -name "*.html" -o -name "*.css" \) \
    ! -path "./node_modules/*" \
    ! -path "./.git/*" \
    ! -path "./.pnpm-store/*" \
    -exec grep -l "etheriatimes" {} + | while read -r file; do
    echo "  Processing: $file"
    sed -i 's/etheriatimes/etheriatimes/gi' "$file"
done

echo "Step 3 completed"
echo ""

# Step 4: Replace Etheriatimes (with capital N)
echo "=== Step 4: Replacing Etheriatimes ==="
find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" -o -name "*.json" -o -name "*.md" -o -name "*.yaml" -o -name "*.yml" -o -name "*.txt" -o -name "*.html" -o -name "*.css" \) \
    ! -path "./node_modules/*" \
    ! -path "./.git/*" \
    ! -path "./.pnpm-store/*" \
    -exec grep -l "Etheriatimes" {} + | while read -r file; do
    echo "  Processing: $file"
    sed -i 's/Etheriatimes/Etheriatimes/g' "$file"
done

echo "Step 4 completed"
echo ""

echo "All replacements completed!"
echo ""
echo "Files modified can be checked with: git status"
