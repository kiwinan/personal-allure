#!/bin/bash

# Script to copy landmark videos from Downloads to public folder
# Usage: ./copy-landmark-videos.sh

SOURCE_DIR="$HOME/Downloads/lanmarks"
DEST_DIR="public/videos/landmarks"

echo "🔍 Looking for videos in: $SOURCE_DIR"

if [ ! -d "$SOURCE_DIR" ]; then
    echo "❌ Folder not found: $SOURCE_DIR"
    echo "📁 Please check the folder name (might be 'landmarks' instead of 'lanmarks')"
    exit 1
fi

# Create destination directory
mkdir -p "$DEST_DIR"

# Find and copy videos
echo "📹 Copying videos..."
count=0

# Copy all video files
for video in "$SOURCE_DIR"/*.{mp4,mov,avi,MOV,MP4,AVI} 2>/dev/null; do
    if [ -f "$video" ]; then
        filename=$(basename "$video")
        # Convert to lowercase and replace spaces
        newname=$(echo "$filename" | tr '[:upper:]' '[:lower:]' | tr ' ' '-')
        
        # If it's the first video, name it full-landmarks.mp4
        if [ $count -eq 0 ]; then
            cp "$video" "$DEST_DIR/full-landmarks.mp4"
            echo "✅ Copied: $filename → full-landmarks.mp4"
        else
            cp "$video" "$DEST_DIR/$newname"
            echo "✅ Copied: $filename → $newname"
        fi
        count=$((count + 1))
    fi
done

if [ $count -eq 0 ]; then
    echo "❌ No videos found in $SOURCE_DIR"
    echo "💡 Make sure your videos are in the folder"
else
    echo ""
    echo "✅ Successfully copied $count video(s)"
    echo "📁 Videos are now in: $DEST_DIR"
    echo ""
    echo "🎬 Next steps:"
    echo "   1. Check that 'full-landmarks.mp4' looks good"
    echo "   2. The component will automatically add overlay lines"
    echo "   3. Deploy and test!"
fi

