import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { Upload, Video, Loader2, Play } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import CheckoutDialog from "./CheckoutDialog";

interface VideoAnalysisDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const VideoAnalysisDialog = ({ open, onOpenChange }: VideoAnalysisDialogProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const navigate = useNavigate();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // ✅ FIX: Restore video state after payment redirect
  useEffect(() => {
    // Check if we're returning from payment
    const paymentSuccess = localStorage.getItem('open_video_analysis') === '1';
    const savedVideoData = localStorage.getItem('pending_video_data');
    const savedVideoMetadata = localStorage.getItem('pending_video_metadata');
    
    const restoreVideo = async (videoData: string) => {
      try {
        const { fileName, fileSize, fileType, videoDataUrl } = JSON.parse(videoData);
        
        // Restore video from data URL
        const response = await fetch(videoDataUrl);
        const blob = await response.blob();
        const file = new File([blob], fileName, { type: fileType });
        const url = URL.createObjectURL(file);
        setSelectedFile(file);
        setPreviewUrl(url);
        
        toast({
          title: "Video Restored",
          description: "Your video has been restored. Ready to analyze.",
        });
        
        // Clear the flag
        localStorage.removeItem('open_video_analysis');
        localStorage.removeItem('pending_video_data');
      } catch (err) {
        console.error('Failed to restore video:', err);
        localStorage.removeItem('pending_video_data');
        localStorage.removeItem('open_video_analysis');
        toast({
          title: "Restore Failed",
          description: "Please upload your video again.",
          variant: "destructive",
        });
      }
    };
    
    if (paymentSuccess && open) {
      if (savedVideoData) {
        // Full video data available
        restoreVideo(savedVideoData);
      } else if (savedVideoMetadata) {
        // Only metadata available - prompt user to re-upload
        try {
          const metadata = JSON.parse(savedVideoMetadata);
          toast({
            title: "Video Too Large",
            description: `Please re-upload: ${metadata.fileName}`,
            variant: "destructive",
          });
          localStorage.removeItem('pending_video_metadata');
          localStorage.removeItem('open_video_analysis');
        } catch (err) {
          console.error('Failed to parse video metadata:', err);
          localStorage.removeItem('pending_video_metadata');
          localStorage.removeItem('open_video_analysis');
        }
      }
    }
    
    // Listen for payment success event
    const handlePaymentSuccess = () => {
      const savedVideoData = localStorage.getItem('pending_video_data');
      if (savedVideoData) {
        restoreVideo(savedVideoData);
      }
    };
    
    window.addEventListener('irisathena:open_video_analysis', handlePaymentSuccess);
    window.addEventListener('payment-success-restore', handlePaymentSuccess);
    
    return () => {
      window.removeEventListener('irisathena:open_video_analysis', handlePaymentSuccess);
      window.removeEventListener('payment-success-restore', handlePaymentSuccess);
    };
  }, [open, toast]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("video/")) {
        toast({
          title: "Invalid File",
          description: "Please select a video file (MP4, MOV, AVI)",
          variant: "destructive",
        });
        return;
      }

      if (file.size > 100 * 1024 * 1024) {
        toast({
          title: "File Too Large",
          description: "Please select a video under 100MB",
          variant: "destructive",
        });
        return;
      }

      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setAnalysisResults(null);

      // ✅ FIX: Persist video state for payment redirect
      // ⚠️ BUG FIX: localStorage has 5-10MB limit, so we only store metadata for large files
      try {
        const MAX_LOCALSTORAGE_SIZE = 5 * 1024 * 1024; // 5MB limit
        
        if (file.size > MAX_LOCALSTORAGE_SIZE) {
          // Video too large for localStorage - store only metadata
          const videoMetadata = {
            fileName: file.name,
            fileSize: file.size,
            fileType: file.type,
            timestamp: Date.now()
          };
          localStorage.setItem('pending_video_metadata', JSON.stringify(videoMetadata));
          console.warn('Video too large for localStorage persistence. User will need to re-upload after payment.');
        } else {
          // Small video - can store as data URL
          const reader = new FileReader();
          reader.onerror = () => {
            console.warn('Failed to read video file for persistence');
          };
          reader.onloadend = () => {
            try {
              const videoData = {
                fileName: file.name,
                fileSize: file.size,
                fileType: file.type,
                videoDataUrl: reader.result,
                timestamp: Date.now()
              };
              localStorage.setItem('pending_video_data', JSON.stringify(videoData));
            } catch (err) {
              // localStorage quota exceeded
              console.warn('localStorage quota exceeded, storing metadata only:', err);
              const videoMetadata = {
                fileName: file.name,
                fileSize: file.size,
                fileType: file.type,
                timestamp: Date.now()
              };
              localStorage.setItem('pending_video_metadata', JSON.stringify(videoMetadata));
            }
          };
          reader.readAsDataURL(file);
        }
      } catch (err) {
        console.warn('Failed to persist video state:', err);
      }
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 3000));

      const mockResults = `
## Video Analysis Results

### Facial Expression Analysis
- **Total Frames Analyzed**: 450 frames (15 seconds @ 30fps)
- **Expression Variation**: High dynamic range detected
- **Smile Consistency**: 89% natural smile detected

### Movement Analysis
- **Head Movement**: Minimal movement, good positioning
- **Facial Muscle Activity**: Symmetrical activation
- **Eye Movement Tracking**: Natural gaze patterns

### Smile Dynamics
- **Smile Width**: 48mm average
- **Lip Symmetry During Smile**: 94%
- **Dental Exposure**: Optimal upper tooth display
- **Gum Display**: Within aesthetic parameters

### Temporal Analysis
- **Smile Onset**: 0.8 seconds (natural)
- **Peak Smile Duration**: 3.2 seconds
- **Smile Offset**: 1.1 seconds (natural)

### Recommendations
- Excellent natural smile dynamics
- Facial expressions are well-balanced
- Consider slight improvements in gum-to-tooth ratio
- Overall aesthetic presentation is very good
      `.trim();

      setAnalysisResults(mockResults);
      toast({
        title: "Analysis Complete",
        description: "Your video analysis is ready.",
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClose = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setAnalysisResults(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Video className="h-6 w-6 text-primary" />
            Video Analysis
          </DialogTitle>
          <DialogDescription>
            Upload a video showing facial expressions and smile for dynamic analysis
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="space-y-6">
            {!selectedFile ? (
              <div className="relative">
                <input
                  type="file"
                  accept="video/mp4,video/quicktime,video/x-msvideo"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  onChange={handleFileSelect}
                  ref={fileInputRef}
                />
                <div
                  className="border-2 border-dashed rounded-lg p-12 text-center hover:bg-accent/50 transition-colors"
                >
                  <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-lg font-medium mb-2">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-sm text-muted-foreground">
                    MP4, MOV, or AVI (max 100MB, 10-30 seconds recommended)
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="aspect-video bg-black rounded-lg overflow-hidden relative">
                  {previewUrl && (
                    <video
                      src={previewUrl}
                      className="w-full h-full object-contain"
                      controls
                    />
                  )}
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg bg-card">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <Video className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium truncate max-w-[200px]">
                        {selectedFile.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {(selectedFile.size / (1024 * 1024)).toFixed(1)} MB
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedFile(null);
                      setPreviewUrl(null);
                    }}
                  >
                    Change
                  </Button>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <h3 className="font-semibold text-amber-800 flex items-center gap-2">
                    <span className="bg-amber-600 text-white text-xs px-2 py-0.5 rounded-full">PRO FEATURE</span>
                    Unlock Full Analysis
                  </h3>
                  <p className="text-sm text-amber-700 mt-1 mb-3">
                    Get a comprehensive video analysis report, including smile dynamics and facial expression metrics, for just <strong>$9.99</strong>.
                  </p>
                  <Button
                    className="w-full bg-amber-600 hover:bg-amber-700"
                    size="lg"
                    onClick={() => setCheckoutOpen(true)}
                    disabled={isAnalyzing}
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        Pay & Analyze Video
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>

      <CheckoutDialog
        open={checkoutOpen}
        onOpenChange={setCheckoutOpen}
        price="$9.99"
        productName="Video Analysis Report"
      />
    </Dialog>
  );
};

export default VideoAnalysisDialog;
