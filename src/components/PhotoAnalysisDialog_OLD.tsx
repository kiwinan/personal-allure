import { useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { Upload, Camera, Loader2, Sparkles, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PhotoAnalysisDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Mock analysis results - embedded for reliability
const getMockResult = () => {
  const results = [
    {
      score: 87,
      data: `## Facial Analysis Results

### Overall Assessment Score: 87/100

### Facial Symmetry (89/100)
- **Vertical Symmetry**: Excellent - Well-balanced vertical alignment
- **Horizontal Symmetry**: Good - Minor asymmetry in lower third (within normal range)
- **Details**: Facial symmetry is within optimal aesthetic parameters. The slight deviation is common and adds natural character.

### Facial Proportions
- **Upper Third**: 32% (Optimal: 33%)
- **Middle Third**: 35% (Optimal: 33%)
- **Lower Third**: 33% (Optimal: 33%)
- **Assessment**: Facial thirds are well-proportioned with classic aesthetic balance. Middle third shows slight elongation which enhances facial harmony.

### Key Measurements
- **Facial Width-to-Height Ratio**: 1.4:1 (Ideal: 1.38:1)
- **Golden Ratio Compliance**: 82%
- **Jawline Angle**: 125° (Optimal: 120-130°)
- **Nasal Alignment**: Centered - 0.2mm deviation

### Dental & Smile Analysis
- **Smile Symmetry**: 91/100
- **Teeth Alignment**: Excellent - Upper incisors well-aligned
- **Gingival Health**: Healthy - Pink gingiva, good contour

#### Dental Recommendations:
- Consider minor teeth whitening for enhanced aesthetics
- Maintain current oral hygiene routine

### Key Strengths
✓ Strong vertical facial symmetry
✓ Well-proportioned facial thirds
✓ Excellent dental alignment
✓ Healthy smile characteristics

### Recommendations
• Facial structure shows excellent balance and harmony
• Minor enhancements could optimize horizontal symmetry
• Consider consultation for smile optimization techniques

---
*Note: This is a demonstration analysis. For personalized assessment and treatment recommendations, please schedule a professional consultation.*`
    },
    {
      score: 92,
      data: `## Facial Analysis Results

### Overall Assessment Score: 92/100

### Facial Symmetry (94/100)
- **Vertical Symmetry**: Excellent - Near-perfect vertical symmetry
- **Horizontal Symmetry**: Excellent - Balanced horizontal features
- **Details**: Exceptional facial symmetry observed. Both vertical and horizontal axes show optimal balance.

### Facial Proportions
- **Upper Third**: 33% (Optimal: 33%)
- **Middle Third**: 34% (Optimal: 33%)
- **Lower Third**: 33% (Optimal: 33%)
- **Assessment**: Ideal facial proportions matching classical aesthetic standards. Exceptionally balanced facial thirds.

### Key Measurements
- **Facial Width-to-Height Ratio**: 1.38:1 (Ideal: 1.38:1)
- **Golden Ratio Compliance**: 94%
- **Jawline Angle**: 123° (Optimal: 120-130°)
- **Nasal Alignment**: Perfect midline alignment

### Dental & Smile Analysis
- **Smile Symmetry**: 95/100
- **Teeth Alignment**: Excellent - Ideal arch form and positioning
- **Gingival Health**: Optimal - Excellent gingival health and contour

#### Dental Recommendations:
- Maintain current dental care routine
- Regular professional cleanings recommended

### Key Strengths
✓ Exceptional facial symmetry (top 10%)
✓ Ideal facial proportions
✓ Golden ratio compliance excellent
✓ Outstanding smile aesthetics

### Recommendations
• Facial structure demonstrates excellent aesthetic harmony
• No significant modifications recommended
• Natural beauty is well-balanced and proportionate

---
*Note: This is a demonstration analysis. For personalized assessment and treatment recommendations, please schedule a professional consultation.*`
    },
    {
      score: 78,
      data: `## Facial Analysis Results

### Overall Assessment Score: 78/100

### Facial Symmetry (75/100)
- **Vertical Symmetry**: Good - Minor deviation in upper third
- **Horizontal Symmetry**: Moderate - Noticeable asymmetry in midface
- **Details**: Moderate asymmetry detected, primarily in the midface region. This is within normal variation but could be optimized for enhanced harmony.

### Facial Proportions
- **Upper Third**: 36% (Optimal: 33%)
- **Middle Third**: 32% (Optimal: 33%)
- **Lower Third**: 32% (Optimal: 33%)
- **Assessment**: Upper third shows slight elongation. Lower and middle thirds are well-balanced. Overall proportions are within acceptable aesthetic range.

### Key Measurements
- **Facial Width-to-Height Ratio**: 1.5:1 (Ideal: 1.38:1)
- **Golden Ratio Compliance**: 74%
- **Jawline Angle**: 118° (Optimal: 120-130°)
- **Nasal Alignment**: 2.1mm left deviation

### Dental & Smile Analysis
- **Smile Symmetry**: 82/100
- **Teeth Alignment**: Good - Minor crowding in lower arch
- **Gingival Health**: Good - Healthy tissue, slight recession noted

#### Dental Recommendations:
- Consider orthodontic consultation for minor alignment optimization
- Monitor gingival health - maintain consistent hygiene

### Key Strengths
✓ Well-proportioned lower two-thirds
✓ Good overall facial structure
✓ Healthy dental foundation
✓ Strong jawline definition

### Recommendations
• Consider non-surgical facial balancing techniques
• Potential orthodontic treatment could enhance smile symmetry
• Consultation with aesthetic specialist recommended for personalized plan

---
*Note: This is a demonstration analysis. For personalized assessment and treatment recommendations, please schedule a professional consultation.*`
    }
  ];
  
  return results[Math.floor(Math.random() * results.length)].data;
};

const PhotoAnalysisDialog = ({ open, onOpenChange }: PhotoAnalysisDialogProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        toast({
          title: "Invalid File",
          description: "Please select an image file (JPG, PNG, WEBP)",
          variant: "destructive",
        });
        return;
      }

      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "File Too Large",
          description: "Please select an image under 10MB",
          variant: "destructive",
        });
        return;
      }

      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setAnalysisResults(null);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);
    
    // Simulate AI analysis with realistic timing (demo mode)
    try {
      // Simulate processing stages
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Get mock analysis results (embedded for reliability)
      const mockResults = getMockResult();

      setAnalysisResults(mockResults);
      toast({
        title: "Analysis Complete",
        description: "Your comprehensive facial analysis is ready.",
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
            <Camera className="h-6 w-6 text-primary" />
            2D Photo Analysis
            <span className="ml-2 text-xs bg-blue-500 text-white px-3 py-1 rounded-full flex items-center gap-1 font-bold">
              <Sparkles className="h-3 w-3" />
              INTERACTIVE DEMO
            </span>
          </DialogTitle>
          <DialogDescription>
            See our comprehensive analysis capabilities with sample results
          </DialogDescription>
        </DialogHeader>

        {/* Demo Mode Banner - Clear Messaging */}
        <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border-2 border-blue-300 rounded-lg p-5 shadow-sm">
          <div className="flex items-start gap-3 mb-3">
            <div className="bg-blue-500 text-white p-2 rounded-lg flex-shrink-0">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="font-bold text-blue-900 text-base mb-1">
                📸 This is a Demonstration Mockup
              </p>
              <p className="text-sm text-blue-800 leading-relaxed">
                Upload any photo to explore our analysis interface with sample results. This demo showcases:
              </p>
              <ul className="text-sm text-blue-700 mt-2 space-y-1">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span> Facial symmetry & proportion analysis
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span> Dental & smile assessment metrics
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span> Professional report formatting
                </li>
              </ul>
            </div>
          </div>
          <div className="bg-white/80 rounded-lg p-3 border border-blue-200">
            <p className="text-xs text-blue-900">
              <span className="font-bold">🎬 Video Analysis is LIVE:</span> For real AI-powered analysis with actual processing, 
              <button 
                onClick={() => onOpenChange(false)}
                className="underline font-semibold mx-1 hover:text-blue-600"
              >
                try our Video Analysis
              </button>
              ($20 • Instant Results)
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {!previewUrl ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed rounded-lg p-12 text-center cursor-pointer hover:border-primary transition-colors"
            >
              <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-lg font-medium mb-2">
                Click to upload or drag and drop
              </p>
              <p className="text-sm text-muted-foreground">
                JPG, PNG, or WEBP (max 10MB)
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>
          ) : (
            <>
              <div className="relative rounded-lg overflow-hidden border">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full h-auto max-h-96 object-contain bg-muted"
                />
              </div>

              {analysisResults ? (
                <div className="space-y-4">
                  <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-lg p-6 border border-slate-200">
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles className="h-5 w-5 text-primary" />
                      <h3 className="text-lg font-semibold">Sample Analysis Results</h3>
                      <span className="ml-auto text-xs bg-blue-500 text-white px-2 py-1 rounded-full">DEMO DATA</span>
                    </div>
                    <div className="prose prose-sm max-w-none whitespace-pre-line text-sm bg-white rounded-lg p-4 shadow-sm">
                      {analysisResults}
                    </div>
                  </div>
                  
                  {/* CTA Banner */}
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-green-500 text-white p-2 rounded-lg flex-shrink-0">
                        <Zap className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-green-900 text-sm mb-1">
                          Ready for Real Analysis?
                        </p>
                        <p className="text-xs text-green-700">
                          Our Video Analysis is live and processing real results with clinical-grade AI • $20 • Instant delivery
                        </p>
                      </div>
                      <Button
                        onClick={() => {
                          onOpenChange(false);
                          // Trigger video analysis dialog (would need to be passed as prop)
                        }}
                        className="bg-green-600 hover:bg-green-700 text-sm px-4 py-2"
                      >
                        Try Video
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex gap-3">
                  <Button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="flex-1 text-base px-6 py-3"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      "Analyze Photo"
                    )}
                  </Button>
                  <Button
                    onClick={() => {
                      setSelectedFile(null);
                      setPreviewUrl(null);
                    }}
                    className="border border-gray-300 text-base px-6 py-3"
                  >
                    Change Photo
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PhotoAnalysisDialog;
