#!/bin/bash
set -e

REPO_ROOT="/home/liam/Bureau/enterprise/etheriatimes"
cd "$REPO_ROOT"

echo "Starting replacements..."
echo ""

# Step 1: Replace etheriatimes (case-insensitive) with etheriatimes
echo "=== Step 1: Replacing etheriatimes ==="
find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" -o -name "*.json" -o -name "*.md" -o -name "*.yaml" -o -name "*.yml" -o -name "*.txt" -o -name "*.html" -o -name "*.css" \) \
    ! -path "./node_modules/*" \
    ! -path "./.git/*" \
    ! -path "./.pnpm-store/*" \
    -exec grep -l "etheriatimes" {} + | while read -r file; do
    echo "  Replacing in: $file"
    sed -i 's/etheriatimes/etheriatimes/gi' "$file"
done
echo "Step 1 completed"
echo ""

# Step 2: Replace Etheriatimes (with space) with Etheriatimes
echo "=== Step 2: Replacing Etheriatimes ==="
find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" -o -name "*.json" -o -name "*.md" -o -name "*.yaml" -o -name "*.yml" -o -name "*.txt" -o -name "*.html" -o -name "*.css" \) \
    ! -path "./node_modules/*" \
    ! -path "./.git/*" \
    ! -path "./.pnpm-store/*" \
    -exec grep -l "Etheriatimes" {} + | while read -r file; do
    echo "  Replacing in: $file"
    sed -i 's/Etheriatimes/Etheriatimes/g' "$file"
done
echo "Step 2 completed"
echo ""

# Step 3: Replace etheriatimes (case-insensitive) with etheriatimes
echo "=== Step 3: Replacing etheriatimes ==="
find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" -o -name "*.json" -o -name "*.md" -o -name "*.yaml" -o -name "*.yml" -o -name "*.txt" -o -name "*.html" -o -name "*.css" \) \
    ! -path "./node_modules/*" \
    ! -path "./.git/*" \
    ! -path "./.pnpm-store/*" \
    -exec grep -l "etheriatimes" {} + | while read -r file; do
    echo "  Replacing in: $file"
    sed -i 's/etheriatimes/etheriatimes/gi' "$file"
done
echo "Step 3 completed"
echo ""

echo "All replacements completed!"
echo ""

# Count remaining references
REMAINING_ASTRON=$(find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" -o -name "*.json" -o -name "*.md" -o -name "*.yaml" -o -name "*.yml" -o -name "*.txt" -o -name "*.html" -o -name "*.css" \) \
    ! -path "./node_modules/*" \
    ! -path "./.git/*" \
    ! -path "./.pnpm-store/*" \
    -exec grep -l "etheriatimes" {} + | wc -l)

REMAINING_ETHERIATIMES=$(find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" -o -name "*.json" -o -name "*.md" -o -name "*.yaml" -o -name "*.yml" -o -name "*.txt" -o -name "*.html" -o -name "*.css" \) \
    ! -path "./node_modules/*" \
    ! -path "./.git/*" \
    ! -path "./.pnpm-store/*" \
    -exec grep -l "etheriatimes" {} + | wc -l)

echo "Remaining files with etheriatimes: $REMAINING_ASTRON"
echo "Remaining files with etheriatimes: $REMAINING_ETHERIATIMES"
