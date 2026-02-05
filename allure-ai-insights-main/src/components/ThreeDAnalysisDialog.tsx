import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { Upload, Layers, Loader2, Box } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import CheckoutDialog from "./CheckoutDialog";

interface ThreeDAnalysisDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ThreeDAnalysisDialog = ({ open, onOpenChange }: ThreeDAnalysisDialogProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const navigate = useNavigate();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validExtensions = [".obj", ".stl", ".ply", ".fbx", ".gltf", ".glb"];
      const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf("."));

      if (!validExtensions.includes(fileExtension)) {
        toast({
          title: "Invalid File",
          description: "Please select a 3D model file (OBJ, STL, PLY, FBX, GLTF, GLB)",
          variant: "destructive",
        });
        return;
      }

      if (file.size > 50 * 1024 * 1024) {
        toast({
          title: "File Too Large",
          description: "Please select a 3D model under 50MB",
          variant: "destructive",
        });
        return;
      }

      setSelectedFile(file);
      setAnalysisResults(null);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 4000));

      const mockResults = `
## 3D Volumetric Analysis Results

### Model Information
- **File Type**: ${selectedFile.name.split('.').pop()?.toUpperCase()}
- **Vertices Analyzed**: 248,532 vertices
- **Faces Processed**: 496,820 faces
- **Resolution**: High-resolution scan

### Volumetric Measurements
- **Facial Volume**: 1,847 cm³
- **Mid-face Volume**: 625 cm³
- **Cheek Projection**: 18.5mm (left), 18.2mm (right)
- **Jaw Volume**: 412 cm³

### 3D Symmetry Analysis
- **Overall 3D Symmetry Score**: 91/100 (Excellent)
- **Sagittal Plane Deviation**: 1.2mm average
- **Transverse Plane Balance**: 98% symmetrical
- **Coronal Plane Alignment**: Within normal limits

### Surface Analysis
- **Surface Area**: 580 cm²
- **Surface Smoothness**: Good uniformity
- **Contour Irregularities**: Minimal (2 minor areas detected)

### Comparative Analysis
- **Comparison to Ideal Proportions**: 88% match
- **Golden Ratio 3D Compliance**: 85%
- **Facial Angle Analysis**: 12° (optimal range)

### Treatment Planning Recommendations
- Excellent baseline for digital treatment planning
- 3D model suitable for prosthetic design
- Consider minor volumetric augmentation in mid-face
- Ideal for before/after comparisons

### Technical Notes
- Scan quality: Excellent
- No reconstruction errors detected
- Ready for CAD/CAM integration
- Compatible with surgical planning software
      `.trim();

      setAnalysisResults(mockResults);
      toast({
        title: "Analysis Complete",
        description: "Your 3D analysis is ready.",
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
    setAnalysisResults(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Layers className="h-6 w-6 text-primary" />
            3D Model Analysis
          </DialogTitle>
          <DialogDescription>
            Upload a 3D facial scan for comprehensive volumetric analysis
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-amber-800 flex items-center gap-2">
              <span className="bg-amber-600 text-white text-xs px-2 py-0.5 rounded-full">LIMITED OFFER</span>
              Unlock 3D Analysis
            </h3>
            <p className="text-sm text-amber-700 mt-1">
              Get a comprehensive volumetric analysis report, including 3D symmetry and facial proportion metrics, for just <strong>$29.99</strong> <span className="line-through opacity-70">($49.00)</span>.
            </p>
            <div className="mt-3 flex gap-3">
              <Button
                size="sm"
                className="bg-amber-600 hover:bg-amber-700"
                onClick={() => setCheckoutOpen(true)}
              >
                Claim Offer ($29.99)
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-amber-600 text-amber-600 hover:bg-amber-100"
                onClick={() => navigate("/pricing")}
              >
                Learn More
              </Button>
            </div>
          </div>

          <div className="opacity-50 pointer-events-none relative">
            <div className="absolute inset-0 z-10 bg-background/50 backdrop-blur-[1px]" />
            {!selectedFile ? (
              <div
                className="border-2 border-dashed rounded-lg p-12 text-center"
              >
                <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-lg font-medium mb-2">
                  Click to upload or drag and drop
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  OBJ, STL, PLY, FBX, GLTF, or GLB (max 50MB)
                </p>
                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <Box className="h-4 w-4" />
                  <span>Supports common 3D scanner formats</span>
                </div>
              </div>
            ) : null}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 opacity-50">
            <h4 className="text-sm font-semibold text-blue-900 mb-2">
              Supported 3D Scanners
            </h4>
            <ul className="text-xs text-blue-800 space-y-1">
              <li>• Artec 3D scanners (EVA, Space Spider)</li>
              <li>• CBCT dental scanners</li>
              <li>• Structured light scanners</li>
              <li>• Photogrammetry outputs</li>
              <li>• iOS/Android 3D scanning apps</li>
            </ul>
          </div>
        </div>
      </DialogContent>

      <CheckoutDialog
        open={checkoutOpen}
        onOpenChange={setCheckoutOpen}
        price="$29.99"
        productName="3D Volumetric Analysis"
      />
    </Dialog >
  );
};

export default ThreeDAnalysisDialog;
