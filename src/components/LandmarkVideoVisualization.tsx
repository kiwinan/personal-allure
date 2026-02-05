import React, { useRef, useEffect, useState } from "react";
import { Scan } from "lucide-react";

interface LandmarkVideoVisualizationProps {
  videoSrc: string;
  className?: string;
}

const LandmarkVideoVisualization: React.FC<LandmarkVideoVisualizationProps> = ({
  videoSrc,
  className = "",
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions({ width: rect.width, height: rect.height });
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handlePause = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  // No overlay calculations needed - video has landmarks already

  return (
    <div
      ref={containerRef}
      className={`relative aspect-[4/3] rounded-lg overflow-hidden bg-black/20 ${className}`}
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        playsInline
        loop
        muted
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onLoadedMetadata={() => {
          if (videoRef.current) {
            // Video already optimized at 1.2x speed during FFmpeg processing
            // Auto-play for immediate visual impact
            videoRef.current.play().catch(() => {
              // Auto-play blocked, user will need to click
            });
          }
        }}
      >
        <source src={videoSrc} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* NO OVERLAY LINES - Video already has landmarks baked in */}

      {/* Play/Pause Overlay */}
      {!isPlaying && (
        <button
          onClick={handlePlay}
          className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors z-20"
          aria-label="Play video"
        >
          <div className="w-16 h-16 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-xl">
            <svg
              className="w-8 h-8 text-prism-cyan ml-1"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </button>
      )}

      {/* Status Badge - Removed "491 landmarks" text as requested */}
      <div className="absolute bottom-2 right-2 text-[10px] text-white/80 font-mono flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2 py-1 rounded">
        <div className="w-1 h-1 bg-emerald-400 rounded-full animate-pulse" />
        <Scan className="h-3 w-3" />
      </div>
    </div>
  );
};

export default LandmarkVideoVisualization;

