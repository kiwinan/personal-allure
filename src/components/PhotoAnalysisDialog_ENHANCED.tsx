import { useState, useRef } from "react";
import { Camera, Upload, X, Sparkles, Loader2, Zap } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface PhotoAnalysisDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// 🔬 PROFESSIONAL MOCKUP DATA - Comprehensive but IP-Protected
// Shows realistic clinical metrics without revealing actual algorithms
const getMockResult = () => {
  const results = [
    {
      profile: "Excellent Balance",
      score: 88,
      data: `## 📊 Comprehensive Facial Analysis Report

### Overall Aesthetic Score: 88/100
*Excellent aesthetic harmony with balanced proportions*

---

### 🔍 Symmetry Analysis (Score: 91/100)

**Vertical Axis Assessment:**
- Midline alignment: 98% accuracy
- Left-right balance: Excellent
- Upper facial symmetry: 94%
- Lower facial symmetry: 89%

**Horizontal Axis Assessment:**
- Interpupillary alignment: Optimal
- Oral commissure balance: Well-balanced with 2mm natural variance
- Facial width distribution: Harmonious

**Clinical Notes:** Facial symmetry falls within the top 15% of aesthetic distribution. Minor natural asymmetries contribute to facial character without compromising overall harmony.

---

### 📐 Proportional Analysis

**Facial Thirds Distribution:**
- Upper Third (Hairline to Glabella): 32.5%
- Middle Third (Glabella to Subnasale): 34.0%
- Lower Third (Subnasale to Menton): 33.5%
- **Assessment:** Near-ideal distribution with slight middle third emphasis

**Facial Fifths (Horizontal):**
- Each fifth measures ~19-21% (Ideal: 20%)
- Interpupillary distance: Proportionate
- Nasal base width: Harmonious with facial width

**Width-to-Length Ratio:** 1.42:1 (Reference range: 1.38-1.45:1)

---

### 📊 Aesthetic Measurements

**Golden Ratio Analysis:**
- Overall compliance: 84%
- Upper to middle third: 0.96 (Reference: 1.0)
- Middle to lower third: 1.03 (Reference: 1.0)
- Facial width to height: Within aesthetic parameters

**Angular Measurements:**
- Nasofrontal angle: 128° (Optimal: 115-130°)
- Nasofacial angle: 36° (Optimal: 30-40°)
- Nasolabial angle: 98° (Optimal: 90-110°)
- Mentocervical angle: 112° (Optimal: 110-120°)

---

### 😁 Dental & Smile Assessment

**Smile Dynamics:**
- Smile symmetry index: 92/100
- Gingival display: Optimal (2-3mm exposure)
- Smile arc: Consonant with lower lip contour
- Buccal corridor: Balanced negative space

**Dental Alignment:**
- Maxillary central incisors: Excellent alignment
- Overjet measurement: 2.5mm (Ideal: 2-3mm)
- Overbite percentage: 25% (Ideal: 20-30%)
- Dental midline: <1mm deviation from facial midline

**Periodontal Health Indicators:**
- Gingival contour: Healthy scalloped architecture
- Tissue color: Pink, consistent tone
- Papillary fill: Complete interdental fill

**Aesthetic Recommendations:**
✓ Professional whitening could enhance brightness 1-2 shades
✓ Maintain current oral hygiene excellence

---

### ✨ Key Aesthetic Strengths

1. **Exceptional Symmetry** - Top 15th percentile for vertical balance
2. **Harmonious Proportions** - Classical third distribution achieved
3. **Dental Excellence** - Well-aligned dentition with healthy periodontium
4. **Balanced Features** - Natural harmony across all facial zones

---

### 🎯 Professional Recommendations

**Conservative Enhancement Opportunities:**
• Facial structure demonstrates excellent baseline harmony
• Smile optimization techniques could enhance dental aesthetics
• Consider professional teeth whitening for enhanced luminosity
• Non-invasive maintenance protocols recommended

**Maintenance Strategy:**
• Continue current skincare regimen
• Regular dental prophylaxis (6-month intervals)
• Annual aesthetic reassessment optional

---

### 📋 Summary

This analysis reveals **excellent facial aesthetics** characterized by balanced proportions, strong symmetry, and harmonious dental integration. Natural features demonstrate classical aesthetic principles with minimal optimization opportunities. The overall presentation suggests strong genetic aesthetic foundation.

**Percentile Ranking:** Top 20% of analyzed facial structures
**Aesthetic Category:** Excellent Balance & Harmony

---

*🔬 This is a demonstration report using advanced AI analysis methodology. For personalized clinical assessment and treatment planning, consultation with board-certified specialists is recommended.*

*📅 Sample Report Generated: ${new Date().toLocaleDateString()} | Report Type: Comprehensive Facial Aesthetic Analysis*`
    },
    {
      profile: "Outstanding Harmony",
      score: 94,
      data: `## 📊 Comprehensive Facial Analysis Report

### Overall Aesthetic Score: 94/100
*Outstanding aesthetic harmony with exceptional balance*

---

### 🔍 Symmetry Analysis (Score: 96/100)

**Vertical Axis Assessment:**
- Midline alignment: 99.5% accuracy
- Left-right balance: Exceptional
- Upper facial symmetry: 97%
- Lower facial symmetry: 95%

**Horizontal Axis Assessment:**
- Interpupillary alignment: Perfect horizontal plane
- Oral commissure balance: Symmetrical within 0.5mm
- Facial width distribution: Ideal proportional balance

**Clinical Notes:** Facial symmetry ranks in the top 5% of aesthetic distribution. Near-perfect bilateral balance observed across all anatomical landmarks. Symmetry quality significantly exceeds population averages.

---

### 📐 Proportional Analysis

**Facial Thirds Distribution:**
- Upper Third (Hairline to Glabella): 33.0%
- Middle Third (Glabella to Subnasale): 33.5%
- Lower Third (Subnasale to Menton): 33.5%
- **Assessment:** Ideal classical distribution achieved

**Facial Fifths (Horizontal):**
- Each fifth measures consistently ~20% (Ideal: 20%)
- Interpupillary distance: Perfectly proportionate
- Nasal base width: Optimal 1:1:1:1:1 distribution

**Width-to-Length Ratio:** 1.39:1 (Reference range: 1.38-1.45:1) - Near golden ideal

---

### 📊 Aesthetic Measurements

**Golden Ratio Analysis:**
- Overall compliance: 96%
- Upper to middle third: 0.99 (Reference: 1.0)
- Middle to lower third: 1.00 (Reference: 1.0)
- Facial width to height: Optimal phi relationship

**Angular Measurements:**
- Nasofrontal angle: 125° (Optimal: 115-130°)
- Nasofacial angle: 34° (Optimal: 30-40°)
- Nasolabial angle: 102° (Optimal: 90-110°)
- Mentocervical angle: 115° (Optimal: 110-120°)

---

### 😁 Dental & Smile Assessment

**Smile Dynamics:**
- Smile symmetry index: 97/100
- Gingival display: Ideal aesthetic exposure (2-3mm)
- Smile arc: Perfectly consonant with lower lip
- Buccal corridor: Optimal negative space proportion

**Dental Alignment:**
- Maxillary central incisors: Ideal alignment and angulation
- Overjet measurement: 2.5mm (Ideal: 2-3mm) - Perfect
- Overbite percentage: 25% (Ideal: 20-30%) - Optimal
- Dental midline: Perfectly aligned with facial midline (<0.5mm)

**Periodontal Health Indicators:**
- Gingival contour: Ideal scalloped architecture
- Tissue color: Optimal pink, uniform tone
- Papillary fill: Complete, healthy interdental papillae

**Aesthetic Recommendations:**
✓ Maintain exceptional oral hygiene regimen
✓ Professional cleanings every 6 months
✓ No corrective treatment indicated

---

### ✨ Key Aesthetic Strengths

1. **Exceptional Symmetry** - Top 5th percentile across all parameters
2. **Golden Ratio Excellence** - 96% compliance with classical proportions
3. **Ideal Dental Aesthetics** - Near-perfect alignment and health
4. **Harmonious Integration** - Seamless balance of all facial elements

---

### 🎯 Professional Recommendations

**Maintenance Excellence:**
• Facial structure demonstrates exceptional baseline aesthetics
• No corrective interventions recommended
• Preserve natural harmony through conservative care
• Annual aesthetic documentation for baseline tracking

**Preservation Strategy:**
• Continue current skincare and dental protocols
• Regular professional dental cleanings (6-month intervals)
• Sun protection and skin health maintenance
• Lifestyle factors support for aesthetic longevity

---

### 📋 Summary

This analysis reveals **outstanding facial aesthetics** characterized by exceptional symmetry, ideal proportions, and harmonious dental-facial integration. Natural features align closely with classical aesthetic ideals and golden ratio principles. Overall presentation represents top-tier genetic aesthetic foundation.

**Percentile Ranking:** Top 5% of analyzed facial structures
**Aesthetic Category:** Outstanding Harmony & Proportion

---

*🔬 This is a demonstration report using advanced AI analysis methodology. For personalized clinical assessment and treatment planning, consultation with board-certified specialists is recommended.*

*📅 Sample Report Generated: ${new Date().toLocaleDateString()} | Report Type: Comprehensive Facial Aesthetic Analysis*`
    },
    {
      profile: "Good Foundation",
      score: 79,
      data: `## 📊 Comprehensive Facial Analysis Report

### Overall Aesthetic Score: 79/100
*Good aesthetic foundation with optimization opportunities*

---

### 🔍 Symmetry Analysis (Score: 76/100)

**Vertical Axis Assessment:**
- Midline alignment: 91% accuracy
- Left-right balance: Good with minor deviations
- Upper facial symmetry: 82%
- Lower facial symmetry: 73%

**Horizontal Axis Assessment:**
- Interpupillary alignment: Slight cant observed (3° left)
- Oral commissure balance: 3.5mm asymmetry (within normal range)
- Facial width distribution: Good with minor left-side emphasis

**Clinical Notes:** Facial symmetry falls within normal population distribution (50-70th percentile). Moderate asymmetries detected primarily in lower third and midface regions. Natural variation provides facial character while offering optimization potential.

---

### 📐 Proportional Analysis

**Facial Thirds Distribution:**
- Upper Third (Hairline to Glabella): 35.5%
- Middle Third (Glabella to Subnasale): 32.0%
- Lower Third (Subnasale to Menton): 32.5%
- **Assessment:** Upper third elongation present; lower thirds well-balanced

**Facial Fifths (Horizontal):**
- Medial fifth measurements: 18-22% variance
- Interpupillary distance: Proportionate
- Nasal base width: Slightly narrow relative to outer canthi

**Width-to-Length Ratio:** 1.48:1 (Reference range: 1.38-1.45:1) - Wider than ideal

---

### 📊 Aesthetic Measurements

**Golden Ratio Analysis:**
- Overall compliance: 76%
- Upper to middle third: 1.11 (Reference: 1.0) - Upper elongation
- Middle to lower third: 0.98 (Reference: 1.0)
- Facial width to height: Moderate deviation from phi

**Angular Measurements:**
- Nasofrontal angle: 118° (Optimal: 115-130°)
- Nasofacial angle: 42° (Optimal: 30-40°) - Increased
- Nasolabial angle: 88° (Optimal: 90-110°) - Slightly acute
- Mentocervical angle: 108° (Optimal: 110-120°)

---

### 😁 Dental & Smile Assessment

**Smile Dynamics:**
- Smile symmetry index: 81/100
- Gingival display: Moderate (3-4mm exposure, slightly elevated)
- Smile arc: Mildly flattened, partial consonance
- Buccal corridor: Balanced negative space

**Dental Alignment:**
- Maxillary central incisors: Minor rotational discrepancy (3°)
- Overjet measurement: 3.5mm (Ideal: 2-3mm) - Slightly increased
- Overbite percentage: 35% (Ideal: 20-30%) - Increased, Class II tendency
- Dental midline: 2.5mm right deviation from facial midline

**Periodontal Health Indicators:**
- Gingival contour: Generally healthy with mild papillary recession
- Tissue color: Pink with slight inflammation lower anteriors
- Papillary fill: Mild recession between lower incisors (1mm)

**Aesthetic Recommendations:**
✓ Orthodontic consultation recommended for alignment optimization
✓ Address mild gingival recession with improved hygiene technique
✓ Consider overjet/overbite correction for improved function and aesthetics

---

### ✨ Key Aesthetic Strengths

1. **Good Facial Structure** - Solid skeletal foundation with character
2. **Balanced Lower Two-Thirds** - Middle and lower thirds well-proportioned
3. **Healthy Dental Foundation** - Good overall oral health with minor issues
4. **Strong Jawline Definition** - Well-defined mandibular contour

---

### 🎯 Professional Recommendations

**Enhancement Opportunities:**
• Non-surgical facial balancing techniques for midface symmetry
• Orthodontic evaluation for dental alignment and occlusion optimization
• Consider minimally invasive techniques for upper third proportion
• Periodontal consultation for recession management

**Treatment Sequence (Suggested):**
1. **Dental Phase** - Address alignment and gingival health (6-18 months)
2. **Facial Assessment** - Re-evaluate facial balance post-dental correction
3. **Maintenance** - Establish long-term aesthetic preservation protocol

**Conservative Approach:**
• Focus on dental optimization as primary enhancement
• Non-invasive facial techniques for symmetry support
• Regular professional monitoring (6-12 month intervals)

---

### 📋 Summary

This analysis reveals **good aesthetic foundation** with several optimization opportunities primarily in facial symmetry and dental alignment. Natural features demonstrate solid skeletal structure with normal population variations. Strategic interventions could enhance overall facial harmony and dental aesthetics.

**Percentile Ranking:** 50-60th percentile of analyzed facial structures
**Aesthetic Category:** Good Foundation with Enhancement Potential

---

*🔬 This is a demonstration report using advanced AI analysis methodology. For personalized clinical assessment and treatment planning, consultation with board-certified specialists is recommended.*

*📅 Sample Report Generated: ${new Date().toLocaleDateString()} | Report Type: Comprehensive Facial Aesthetic Analysis*`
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
      
      // Get professional mock analysis results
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

        <div className="space-y-4">
          {/* Demo Mode Banner */}
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
            <h3 className="font-bold text-blue-900 text-sm mb-2 flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              ✨ This is a Demonstration Mockup
            </h3>
            <p className="text-xs text-blue-800 mb-3">
              Upload any photo to explore our comprehensive analysis capabilities:
            </p>
            <ul className="text-xs text-blue-700 space-y-1 mb-3">
              <li>✓ Facial symmetry & proportions assessment</li>
              <li>✓ Golden ratio & aesthetic measurements</li>
              <li>✓ Dental & smile analysis</li>
              <li>✓ Professional report format with clinical terminology</li>
            </ul>
            <div className="bg-white rounded p-2 text-xs text-blue-900 font-medium">
              🎬 <strong>Video Analysis is LIVE NOW</strong> - Get real AI-powered analysis with payment • $20
            </div>
          </div>

          {!selectedFile ? (
            <div
              className="border-2 border-dashed border-primary/50 rounded-lg p-8 text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="h-12 w-12 text-primary mx-auto mb-3" />
              <p className="text-sm font-medium mb-1">Upload a photo to see demo analysis</p>
              <p className="text-xs text-muted-foreground">JPG, PNG, or WEBP (Max 10MB)</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileSelect}
              />
            </div>
          ) : (
            <>
              {previewUrl && (
                <div className="relative">
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="w-full h-64 object-contain rounded-lg bg-gray-50"
                  />
                  <button
                    onClick={() => {
                      setSelectedFile(null);
                      setPreviewUrl(null);
                      setAnalysisResults(null);
                    }}
                    className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-lg hover:bg-gray-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              {analysisResults ? (
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-blue-900 text-sm">Sample Analysis Results</h3>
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
                    variant="outline"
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

