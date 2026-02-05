# Video Setup Instructions for Landmark Visualization

## 📁 Folder Structure

Place your 4 landmark videos in:
```
public/videos/landmarks/
```

## 🎬 Video Files Expected

1. `full-landmarks.mp4` - Main video (used in sample report)
2. `midline-landmarks.mp4` - Midline connections
3. `facial-thirds-landmarks.mp4` - Facial thirds visualization
4. `inter-zygomatic-landmarks.mp4` - Inter-zygomatic measurements

## ✂️ Video Processing Recommendations

### Crop the Woman
- Use video editing software (FFmpeg, Premiere, Final Cut) to crop to face area
- Maintain aspect ratio (4:3 recommended)
- Center the face in frame

### Speed Up
- Recommended: 1.2x - 1.5x speed
- The component automatically sets playbackRate to 1.2x
- You can pre-process videos to be faster if desired

### Video Specifications
- **Format**: MP4 (H.264 codec)
- **Resolution**: 720p or higher
- **Aspect Ratio**: 4:3 (matches component)
- **Duration**: 5-10 seconds (looped)
- **Size**: Optimize for web (< 5MB per video)

## 🎨 Overlay Lines (Already Implemented)

The component automatically adds:
- **Midline** (vertical, cyan) - Connects facial symmetry points
- **Facial Thirds** (horizontal, violet) - Divides face into thirds
- **Base of Nose Line** (horizontal, magenta)
- **Mouth Width Line** (horizontal, magenta)
- **Inter-Zygomatic Line** (horizontal, cyan) - Malar width
- **Malar Area Compartment** (very light, transparent cyan)

## 📝 Next Steps

1. Copy your 4 videos to `public/videos/landmarks/`
2. Rename the main video to `full-landmarks.mp4`
3. The component will automatically display it
4. Overlay lines will be drawn on top

## 🔧 FFmpeg Commands (Optional)

If you want to process videos with FFmpeg:

```bash
# Crop and speed up
ffmpeg -i input.mp4 -vf "crop=w:h:x:y,setpts=0.833*PTS" -r 30 output.mp4

# Optimize for web
ffmpeg -i input.mp4 -vcodec libx264 -crf 23 -preset medium -vf scale=720:-1 output.mp4
```

## ✅ Current Implementation

- ✅ Video player with play/pause
- ✅ Automatic 1.2x speed
- ✅ Overlay lines (midline, thirds, zygomatic, etc.)
- ✅ Malar area compartment (transparent)
- ✅ Responsive design
- ✅ Removed "491 landmarks" text (showing visually instead)

