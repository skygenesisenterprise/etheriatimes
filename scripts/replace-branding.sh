#!/bin/bash

# Script to replace etheriatimes, discord, and etheriatimes references with etheriatimes

set -euo pipefail

REPO_ROOT="/home/liam/Bureau/enterprise/etheriatimes"
cd "$REPO_ROOT"

# Files to exclude
exclude_patterns=(
    "./node_modules/*"
    "./.pnpm/*"
    "./.next/*"
    "./dist/*"
    "./.git/*"
    "*/.next/*"
    "*/dist/*"
    "*/node_modules/*"
)

# Build find command with exclusions
find_cmd="find . -type f \("
for pattern in "${exclude_patterns[@]}"; do
    find_cmd+=" !-path '$pattern'"
done
find_cmd+=" \)"

# Function to replace in files
replace_in_files() {
    local pattern="$1"
    local replacement="$2"
    
    echo "Replacing '$pattern' with '$replacement'..."
    
    # Find files containing the pattern
    files=$(eval "$find_cmd" -exec grep -l "$pattern" {} \; 2>/dev/null | grep -v ".sh$" || true)
    
    if [ -z "$files" ]; then
        echo "No files found with pattern: $pattern"
        return
    fi
    
    echo "Found $(echo "$files" | wc -l) files with pattern: $pattern"
    
    # Replace in each file
    while IFS= read -r file; do
        if [ -f "$file" ]; then
            # Use sed to replace, handling special characters
            sed -i "s|$pattern|$replacement|g" "$file"
            echo "  Replaced in: $file"
        fi
    done <<< "$files"
}

# Replace etheriatimes with etheriatimes
replace_in_files "etheriatimes" "etheriatimes"
replace_in_files "ETHERIATIMES" "ETHERIATIMES"
replace_in_files "etheriatimes" "etheriatimes"

# Replace etheriatimes with etheriatimes
replace_in_files "etheriatimes" "etheriatimes"
replace_in_files "Etheriatimes" "Etheriatimes"
replace_in_files "ETHERIATIMES" "ETHERIATIMES"

# Replace discord references (but be careful with URLs)
# We'll handle URLs separately

# Replace discord webhook URLs with etheriatimes equivalents
replace_in_files "discord.gg/GUkDugVh34" "etheriatimes.com/community"
replace_in_files "discord.com/api/webhooks" "etheriatimes.com/api/webhooks"

# Replace discord notification type with etheriatimes
replace_in_files 'notificationType: z.literal("discord")' 'notificationType: z.literal("etheriatimes")'
replace_in_files 'type: z.literal("discord")' 'type: z.literal("etheriatimes")'

# Replace discord table references
replace_in_files 'discord: true,' 'etheriatimes: true,'
replace_in_files 'discordId' 'etheriatimesId'

# Replace package names
replace_in_files "@etheriatimes/server" "@etheriatimes/server"
replace_in_files "@etheriatimes/status" "@etheriatimes/status"

# Replace directory names in comments
replace_in_files "apps/astron" "apps/etheriatimes"

# Replace in Docker image names
replace_in_files "skygenesisenterprise/etheriatimes" "skygenesisenterprise/etheriatimes"

echo ""
echo "Replacement complete!"
echo "Please review the changes and test the application."
