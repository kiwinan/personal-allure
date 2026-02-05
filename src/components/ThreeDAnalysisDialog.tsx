import { useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { Upload, Layers, Loader2, Box, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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
## ⚠️ DEMO MODE - Sample Analysis ⚠️

> **IMPORTANT**: This is a demonstration with sample data.
> For real analysis results, please contact our clinical team.

## 3D Volumetric Analysis Results

### Model Information
- **File Type**: ${selectedFile.name.split('.').pop()?.toUpperCase()}
- **Vertices Analyzed**: 248,532 vertices (SAMPLE)
- **Faces Processed**: 496,820 faces (SAMPLE)
- **Resolution**: High-resolution scan

### Volumetric Measurements (DEMO DATA)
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

---
**⚠️ DEMO MODE**: This analysis uses sample data for demonstration purposes.
**For actual clinical analysis**, please upload your real 3D scan after purchase.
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
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6 text-center">
            <Mail className="h-12 w-12 mx-auto mb-4 text-blue-600" />
            <h3 className="font-semibold text-blue-900 text-lg mb-2">
              Contact Sales for 3D Analysis
            </h3>
            <p className="text-sm text-blue-700 mb-4">
              Our 3D volumetric analysis service is available for enterprise and clinical partners. 
              Contact our sales team to discuss pricing and access options.
            </p>
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => window.location.href = "mailto:sales@irisathena.ai?subject=3D Analysis Inquiry"}
            >
              <Mail className="h-4 w-4 mr-2" />
              Contact Sales
            </Button>
          </div>

          <div className="relative opacity-60 grayscale">
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/10 backdrop-blur-[2px] rounded-lg border-2 border-transparent">
              <div className="bg-background/90 p-4 rounded-xl shadow-lg border text-center">
                <Layers className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="font-medium">3D Analysis Available via Sales</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Contact our team to get started
                </p>
              </div>
            </div>

            {!selectedFile ? (
              <div
                className="border-2 border-dashed rounded-lg p-12 text-center"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  accept=".obj,.stl,.ply,.fbx,.gltf,.glb"
                  onChange={handleFileSelect}
                  disabled={true}
                />
                <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-lg font-medium mb-2">
                  Upload Locked
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  OBJ, STL, PLY, FBX, GLTF, or GLB (max 50MB)
                </p>
                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <Box className="h-4 w-4" />
                  <span>Supports common 3D scanner formats</span>
                </div>
              </div>
            ) : (
              <div className="border rounded-lg p-6 bg-muted/30">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Box className="h-6 w-6 text-primary" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="font-medium truncate">{selectedFile.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" className="ml-auto" onClick={() => {
                    setSelectedFile(null);
                    setAnalysisResults(null);
                  }}>
                    Change
                  </Button>
                </div>

                {!analysisResults ? (
                  <Button className="w-full" onClick={handleAnalyze} disabled={isAnalyzing}>
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Processing Volumetric Data...
                      </>
                    ) : (
                      "Run 3D Analysis"
                    )}
                  </Button>
                ) : (
                  <div className="prose prose-sm max-w-none animate-in fade-in slide-in-from-bottom-4">
                    <div className="bg-card border rounded-lg p-4 shadow-sm max-h-[400px] overflow-y-auto whitespace-pre-line">
                      {analysisResults}
                    </div>
                    <Button className="w-full mt-4" variant="outline">
                      Download Full Report (PDF)
                    </Button>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 opacity-70">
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
    </Dialog>
  );
};

export default ThreeDAnalysisDialog;
