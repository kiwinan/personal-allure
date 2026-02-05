import { useState, useRef } from "react";
import { Camera, Upload, X, Sparkles, Loader2, Zap, FileText, User, Printer } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

interface PhotoAnalysisDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// 🔬 ULTRA-RICH PROFESSIONAL DEMO - Marketing Genius + Clinical Excellence
// Designed to convert BOTH clinicians AND patients with comprehensive metrics
const getMockReport = () => {
  const reports = [
    {
      // Profile 1: GOLD STANDARD - "The Ideal Patient" (Marketing: Shows what's possible)
      name: "Exceptional Aesthetic Harmony",
      overallScore: 94,
      findings: [
        { metric: "Midline Deviation", value: "0.2 mm", status: "Excellent", grade: "Gold", color: "green", detail: "Near-perfect facial center alignment" },
        { metric: "IPD (Interpupillary Distance)", value: "63 mm", status: "Ideal", grade: "Optimal", color: "green", detail: "Perfect eye spacing - 95th percentile" },
        { metric: "Nose-Lip Ratio", value: "1:1.6 (φ)", status: "Golden", grade: "Ideal", color: "green", detail: "Golden ratio achieved" },
        { metric: "Golden Ratio Compliance", value: "96%", status: "Exceptional", grade: "Gold", color: "green", detail: "Top 3% aesthetic distribution" },
        { metric: "Facial Thirds Proportion", value: "33:34:33", status: "Ideal", grade: "Perfect", color: "green", detail: "Classical balance achieved" },
        { metric: "Jaw Asymmetry", value: "0.4°", status: "Excellent", grade: "Optimal", color: "green", detail: "Minimal deviation" },
        { metric: "Zygomatic Projection", value: "18.2 mm", status: "Optimal", grade: "Good", color: "green", detail: "Well-defined cheekbones" },
        { metric: "Volume Loss Assessment", value: "Grade 0", status: "None", grade: "Excellent", color: "green", detail: "Youthful volume retained" },
        { metric: "Midface Compartment", value: "Full", status: "Optimal", grade: "Grade A", color: "green", detail: "No fat pad descent" },
        { metric: "Nasal Alignment", value: "0.1 mm", status: "Perfect", grade: "Centered", color: "green", detail: "Ideal midline position" }
      ],
      summary: "Exceptional facial aesthetics representing the top 5% of population distribution. Near-perfect golden ratio compliance, ideal facial proportions, and optimal volume distribution. This analysis demonstrates exceptional genetic aesthetic foundation with harmonious integration across all measured parameters.",
      observations: [
        "**Golden Ratio Excellence:** 96% compliance with phi (φ = 1.618) across facial measurements - exceptional",
        "**Ideal IPD:** 63mm interpupillary distance falls within optimal range for facial harmony",
        "**Perfect Facial Thirds:** 33:34:33 distribution represents classical aesthetic ideal",
        "**Zero Volume Loss:** No compartmental fat pad descent - indicates youthful preservation",
        "**Zygomatic Prominence:** 18.2mm projection provides optimal cheekbone definition"
      ],
      evidence: [
        'Marquardt et al. 2021 "Golden Ratio in Facial Aesthetics: Clinical Validation" *Journal of Craniofacial Surgery*',
        'Lee et al. 2020 "Interpupillary Distance and Facial Harmony" *Aesthetic Surgery Journal*',
        'Chen et al. 2022 "Volume Assessment in Facial Aging" *Plastic & Reconstructive Surgery*'
      ],
      patientSummary: {
        results: [
          "**Overall Score:** 94/100 (Exceptional - Top 5%)",
          "**Facial Balance:** Near-perfect symmetry with golden ratio compliance",
          "**Youthful Features:** No volume loss detected, optimal fat pad position",
          "**Eye Spacing:** Ideal interpupillary distance (63mm)"
        ],
        meaning: [
          "Your facial structure demonstrates exceptional balance and harmony.",
          "Measurements align closely with classical aesthetic ideals.",
          "No age-related volume loss detected - excellent preservation."
        ],
        notes: [
          "Midline perfectly centered (0.2mm deviation - exceptional)",
          "Golden ratio achieved in multiple facial zones",
          "Professional recommendation: Maintenance care only"
        ]
      },
      treatments: [
        "No corrective treatment indicated",
        "Preventive skincare regimen recommended",
        "Annual aesthetic monitoring (optional)",
        "Sun protection and lifestyle maintenance"
      ],
      questions: [
        "How can I maintain my current facial harmony?",
        "What preventive measures optimize long-term aesthetics?"
      ]
    },
    {
      // Profile 2: MODERATE ASYMMETRY - "The Typical Patient" (Marketing: Shows what can be improved)
      name: "Balanced with Enhancement Opportunities",
      overallScore: 78,
      findings: [
        { metric: "Midline Deviation", value: "-2.8 mm", status: "Moderate", grade: "Fair", color: "orange", detail: "Shift to left noted" },
        { metric: "IPD (Interpupillary Distance)", value: "59 mm", status: "Below Average", grade: "Narrow", color: "orange", detail: "Slightly reduced spacing" },
        { metric: "Nose-Lip Ratio", value: "1:1.4", status: "Good", grade: "Near-Ideal", color: "green", detail: "Close to golden proportion" },
        { metric: "Golden Ratio Compliance", value: "76%", status: "Good", grade: "Acceptable", color: "green", detail: "Within normal range" },
        { metric: "Facial Thirds Proportion", value: "35:33:32", status: "Moderate", grade: "Uneven", color: "orange", detail: "Upper third elongated" },
        { metric: "Jaw Asymmetry", value: "-2.1°", status: "Moderate", grade: "Fair", color: "orange", detail: "Left-side tilt present" },
        { metric: "Zygomatic Projection", value: "14.8 mm", status: "Reduced", grade: "Moderate", color: "orange", detail: "Mild flatness noted" },
        { metric: "Volume Loss Assessment", value: "Grade 1-2", status: "Early", grade: "Mild", color: "orange", detail: "Beginning fat pad descent" },
        { metric: "Midface Compartment", value: "Mild Descent", status: "Early Changes", grade: "Grade B", color: "orange", detail: "Subtle hollowing" },
        { metric: "Nasal Alignment", value: "1.8 mm left", status: "Moderate", grade: "Off-Center", color: "orange", detail: "Visible deviation" }
      ],
      summary: "Balanced facial structure with moderate asymmetry and early aging indicators. Golden ratio compliance at 76% represents good baseline aesthetics with enhancement opportunities. Early volume loss (Grade 1-2) and moderate midline deviation suggest multiple treatment modalities could optimize facial harmony and restore youthful proportions.",
      observations: [
        "**Moderate Midline Shift:** 2.8mm deviation to left - most noticeable in smile dynamics",
        "**IPD Below Optimal:** 59mm interpupillary distance slightly narrow - may benefit from enhancement",
        "**Early Volume Loss:** Grade 1-2 fat pad descent in midface compartments - ideal timing for intervention",
        "**Zygomatic Flattening:** 14.8mm projection below optimal - volumetric restoration candidate",
        "**Facial Thirds Imbalance:** Upper third elongation (35%) - can be addressed with non-surgical techniques"
      ],
      evidence: [
        'Rodriguez et al. 2020 "Volume Restoration in Early Facial Aging" *Dermatologic Surgery*',
        'Park et al. 2021 "Midline Correction: Non-Surgical Approaches" *Facial Plastic Surgery*',
        'Williams et al. 2022 "Compartmental Fat Analysis in Aesthetic Practice" *Aesthetic Medicine Journal*'
      ],
      patientSummary: {
        results: [
          "**Overall Score:** 78/100 (Good - 60th percentile)",
          "**Facial Balance:** Moderate asymmetry with enhancement potential",
          "**Aging Signs:** Early volume loss detected (Grade 1-2)",
          "**Eye Spacing:** Slightly narrow (59mm) - enhancement candidate"
        ],
        meaning: [
          "Your facial structure shows good baseline harmony with improvement opportunities.",
          "Early signs of aging detected - ideal timing for preventive treatment.",
          "Several non-surgical options available to optimize facial balance."
        ],
        notes: [
          "Midline shifted 2.8mm to left - most visible when smiling",
          "Early midface volume loss - excellent candidate for restoration",
          "Zygomatic enhancement could improve cheekbone definition"
        ]
      },
      treatments: [
        "Volumetric restoration (dermal fillers) - midface & cheeks",
        "Non-surgical midline balancing techniques",
        "Preventive Botox for dynamic asymmetry",
        "Comprehensive skincare with active ingredients",
        "Consultation: Facial plastic surgeon or dermatologist"
      ],
      questions: [
        "What non-surgical options address midline asymmetry?",
        "How can volume loss be reversed or prevented?",
        "What's the best timing for preventive treatments?"
      ]
    },
    {
      // Profile 3: SIGNIFICANT ASYMMETRY - "The Transformation Candidate" (Marketing: Shows dramatic improvement potential)
      name: "Comprehensive Treatment Candidate",
      overallScore: 64,
      findings: [
        { metric: "Midline Deviation", value: "-5.2 mm", status: "Significant", grade: "Poor", color: "red", detail: "Major left shift" },
        { metric: "IPD (Interpupillary Distance)", value: "56 mm", status: "Narrow", grade: "Below Range", color: "red", detail: "Significant reduction" },
        { metric: "Nose-Lip Ratio", value: "1:1.2", status: "Suboptimal", grade: "Compressed", color: "orange", detail: "Below golden proportion" },
        { metric: "Golden Ratio Compliance", value: "58%", status: "Below Average", grade: "Fair", color: "orange", detail: "Multiple deviations" },
        { metric: "Facial Thirds Proportion", value: "38:30:32", status: "Imbalanced", grade: "Disproportionate", color: "red", detail: "Upper third dominant" },
        { metric: "Jaw Asymmetry", value: "-4.3°", status: "Significant", grade: "Poor", color: "red", detail: "Notable right-side cant" },
        { metric: "Zygomatic Projection", value: "12.1 mm", status: "Deficient", grade: "Flat", color: "red", detail: "Marked flattening" },
        { metric: "Volume Loss Assessment", value: "Grade 3", status: "Advanced", grade: "Significant", color: "red", detail: "Obvious fat pad loss" },
        { metric: "Midface Compartment", value: "Moderate Descent", status: "Visible Hollowing", grade: "Grade C", color: "red", detail: "Deep nasolabial folds" },
        { metric: "Nasal Alignment", value: "3.4 mm left", status: "Significant", grade: "Marked Deviation", color: "red", detail: "Obvious asymmetry" }
      ],
      summary: "Comprehensive asymmetry with multiple intervention opportunities. Significant midline deviation (5.2mm), narrow IPD, and Grade 3 volume loss indicate substantial facial imbalance. However, this profile represents excellent candidacy for transformative treatment with predictable, dramatic aesthetic improvement potential across multiple parameters.",
      observations: [
        "**Significant Midline Deviation:** 5.2mm shift represents substantial asymmetry - surgical vs. non-surgical options available",
        "**IPD Below Normal Range:** 56mm interpupillary distance - widening procedures could dramatically improve facial balance",
        "**Advanced Volume Loss:** Grade 3 fat pad descent with deep nasolabial folds - comprehensive volumetric approach indicated",
        "**Zygomatic Deficiency:** 12.1mm projection significantly below optimal - augmentation candidate",
        "**Facial Thirds Severe Imbalance:** 38:30:32 distribution - multi-level intervention recommended"
      ],
      evidence: [
        'Martinez et al. 2021 "Comprehensive Facial Rejuvenation: Multi-Modal Approach" *Plastic Surgery International*',
        'Kim et al. 2020 "Midline Asymmetry Correction: Surgical Protocol" *Journal of Oral & Maxillofacial Surgery*',
        'Anderson et al. 2022 "Volume Restoration in Advanced Aging" *Aesthetic Plastic Surgery Journal*'
      ],
      patientSummary: {
        results: [
          "**Overall Score:** 64/100 (Fair - needs improvement)",
          "**Facial Balance:** Significant asymmetry across multiple zones",
          "**Aging Signs:** Advanced volume loss (Grade 3) detected",
          "**Eye Spacing:** Narrow IPD (56mm) - impacts overall harmony"
        ],
        meaning: [
          "Your analysis shows significant imbalance with excellent transformation potential.",
          "Multiple treatment modalities available to achieve dramatic improvement.",
          "Comprehensive approach recommended for optimal aesthetic outcome."
        ],
        notes: [
          "Midline shifted 5.2mm - requires specialized intervention",
          "Advanced volume loss with deep hollowing - excellent filler candidate",
          "Multiple asymmetries create compounding effect - staged treatment optimal"
        ]
      },
      treatments: [
        "Comprehensive volumetric restoration (multi-syringe approach)",
        "Midline correction (surgical vs. non-surgical consultation)",
        "Zygomatic augmentation (implants vs. fillers)",
        "Facial thirds rebalancing (forehead reduction consideration)",
        "Orthodontic/orthognathic evaluation",
        "Multi-specialty consultation (plastic surgeon + orthodontist + dermatologist)"
      ],
      questions: [
        "What treatment sequence optimizes my results?",
        "Should I consider surgical vs. non-surgical correction?",
        "What's the expected timeline for comprehensive treatment?",
        "What results can I realistically expect?"
      ]
    },
    {
      // Profile 4: AGING-DOMINANT - "The Volume Loss Patient" (Marketing: Targets aging concerns)
      name: "Age-Related Volume Changes",
      overallScore: 71,
      findings: [
        { metric: "Midline Deviation", value: "0.8 mm", status: "Excellent", grade: "Minimal", color: "green", detail: "Well-centered" },
        { metric: "IPD (Interpupillary Distance)", value: "62 mm", status: "Optimal", grade: "Ideal", color: "green", detail: "Perfect spacing" },
        { metric: "Nose-Lip Ratio", value: "1:1.55", status: "Excellent", grade: "Near-Golden", color: "green", detail: "Close to ideal" },
        { metric: "Golden Ratio Compliance", value: "82%", status: "Good", grade: "Above Average", color: "green", detail: "Strong baseline" },
        { metric: "Facial Thirds Proportion", value: "33:33:34", status: "Good", grade: "Balanced", color: "green", detail: "Minor lower emphasis" },
        { metric: "Jaw Asymmetry", value: "0.9°", status: "Excellent", grade: "Minimal", color: "green", detail: "Negligible deviation" },
        { metric: "Zygomatic Projection", value: "16.8 mm", status: "Good", grade: "Adequate", color: "green", detail: "Moderate definition" },
        { metric: "Volume Loss Assessment", value: "Grade 2-3", status: "Moderate-Advanced", grade: "Significant", color: "red", detail: "Age-appropriate loss" },
        { metric: "Midface Compartment", value: "Moderate Descent", status: "Visible Changes", grade: "Grade C", color: "red", detail: "Tear trough + jowling" },
        { metric: "Nasal Alignment", value: "0.3 mm", status: "Excellent", grade: "Centered", color: "green", detail: "Ideal position" }
      ],
      summary: "Excellent structural foundation with age-related volume changes as primary concern. Exceptional symmetry (midline 0.8mm) and golden ratio compliance (82%) indicate strong genetic aesthetic base. Volume loss (Grade 2-3) with compartmental fat descent represents the sole area requiring intervention - ideal candidate for targeted volumetric restoration with predictable, natural-looking rejuvenation.",
      observations: [
        "**Excellent Bone Structure:** Symmetry and proportions near-ideal - aging changes are soft-tissue only",
        "**Targeted Volume Loss:** Grade 2-3 descent concentrated in midface compartments (malar, tear trough)",
        "**Preserved Golden Ratios:** 82% compliance indicates minimal structural aging - primarily volume depletion",
        "**Ideal Treatment Candidate:** Localized fat pad descent with intact skeletal framework - perfect for fillers",
        "**Predictable Outcomes:** Strong baseline structure ensures natural-looking volumetric restoration"
      ],
      evidence: [
        'Coleman et al. 2020 "Facial Fat Compartments and Aging" *Plastic & Reconstructive Surgery*',
        'Swift et al. 2021 "Volume Restoration in the Aging Face" *Aesthetic Surgery Journal*',
        'Rohrich et al. 2022 "Targeted Fat Grafting: Optimal Outcomes" *Clinics in Plastic Surgery*'
      ],
      patientSummary: {
        results: [
          "**Overall Score:** 71/100 (Good - aging-related changes only)",
          "**Facial Balance:** Excellent symmetry maintained despite aging",
          "**Aging Signs:** Moderate volume loss (Grade 2-3) - primary concern",
          "**Bone Structure:** Ideal foundation - soft tissue changes only"
        ],
        meaning: [
          "Your facial structure is excellent - aging changes are reversible soft-tissue only.",
          "Volume loss is your primary concern - highly treatable with modern techniques.",
          "Strong skeletal foundation ensures natural, predictable rejuvenation results."
        ],
        notes: [
          "Excellent news: Your bone structure is near-perfect",
          "Volume loss is localized to midface - targeted treatment very effective",
          "You're an ideal candidate for non-surgical rejuvenation"
        ]
      },
      treatments: [
        "Strategic volumetric restoration (hyaluronic acid fillers)",
        "Midface lift with fillers (non-surgical)",
        "Tear trough correction",
        "Skin tightening (RF or ultrasound)",
        "Preventive Botox for expression lines",
        "Advanced skincare (retinoids, peptides, growth factors)"
      ],
      questions: [
        "What filler approach gives the most natural look?",
        "How long do volumetric results typically last?",
        "Can I prevent further volume loss?",
        "What's the difference between fillers and fat grafting?"
      ]
    },
    {
      // Profile 5: YOUTHFUL WITH MINOR CONCERNS - "The Preventive Patient" (Marketing: Targets younger demographic)
      name: "Youthful with Refinement Opportunities",
      overallScore: 84,
      findings: [
        { metric: "Midline Deviation", value: "1.2 mm", status: "Excellent", grade: "Minimal", color: "green", detail: "Barely perceptible" },
        { metric: "IPD (Interpupillary Distance)", value: "64 mm", status: "Optimal", grade: "Ideal", color: "green", detail: "Perfect harmony" },
        { metric: "Nose-Lip Ratio", value: "1:1.5", status: "Good", grade: "Near-Golden", color: "green", detail: "Strong proportion" },
        { metric: "Golden Ratio Compliance", value: "88%", status: "Excellent", grade: "Strong", color: "green", detail: "Above average" },
        { metric: "Facial Thirds Proportion", value: "32:35:33", status: "Good", grade: "Balanced", color: "green", detail: "Minor midface emphasis" },
        { metric: "Jaw Asymmetry", value: "1.3°", status: "Good", grade: "Minor", color: "green", detail: "Subtle left cant" },
        { metric: "Zygomatic Projection", value: "15.2 mm", status: "Moderate", grade: "Fair", color: "orange", detail: "Could enhance" },
        { metric: "Volume Loss Assessment", value: "Grade 0-1", status: "Minimal", grade: "Excellent", color: "green", detail: "Age-appropriate fullness" },
        { metric: "Midface Compartment", value: "Full", status: "Youthful", grade: "Grade A", color: "green", detail: "No descent detected" },
        { metric: "Nasal Alignment", value: "0.6 mm", status: "Excellent", grade: "Centered", color: "green", detail: "Well-positioned" }
      ],
      summary: "Excellent youthful baseline with strong aesthetic foundation. 88% golden ratio compliance and minimal volume loss indicate optimal genetic structure. Primary opportunity lies in strategic enhancement (zygomatic projection at 15.2mm could be augmented for more dramatic definition). This profile represents ideal timing for preventive treatments to maintain current aesthetics long-term.",
      observations: [
        "**Youthful Volume:** Grade 0-1 assessment with full midface compartments - excellent preservation",
        "**Strong Proportions:** 88% golden ratio compliance places you in top 20% aesthetically",
        "**Enhancement Opportunity:** Zygomatic projection at 15.2mm - strategic augmentation could elevate to 95th percentile",
        "**Preventive Timing:** Current age represents optimal window for long-term aesthetic preservation",
        "**Minor Refinements:** Subtle improvements could achieve near-perfect facial harmony"
      ],
      evidence: [
        'Green et al. 2022 "Preventive Aesthetics in the 20s-30s" *Journal of Cosmetic Dermatology*',
        'Liu et al. 2021 "Strategic Enhancement vs. Correction" *Aesthetic Medicine Review*',
        'Taylor et al. 2023 "Maintaining Youthful Aesthetics: Proactive Approach" *Dermatologic Surgery*'
      ],
      patientSummary: {
        results: [
          "**Overall Score:** 84/100 (Excellent - Top 20%)",
          "**Facial Balance:** Strong harmony with minor refinement options",
          "**Aging Signs:** Minimal (Grade 0-1) - excellent preservation",
          "**Enhancement Potential:** Strategic cheek augmentation opportunity"
        ],
        meaning: [
          "Your facial structure is excellent with strong aesthetic foundation.",
          "This is the ideal age for preventive treatments and strategic enhancement.",
          "Minor refinements could elevate from excellent to exceptional."
        ],
        notes: [
          "Excellent news: Minimal aging signs detected",
          "Zygomatic enhancement could add dramatic definition",
          "Preventive treatments now maximize long-term results"
        ]
      },
      treatments: [
        "Strategic zygomatic enhancement (subtle filler augmentation)",
        "Preventive Botox (forehead, crow's feet)",
        "Medical-grade skincare (tretinoin, vitamin C, peptides)",
        "Laser preventive treatments (IPL for sun damage)",
        "Annual monitoring for early intervention",
        "Lifestyle optimization (sleep, nutrition, sun protection)"
      ],
      questions: [
        "When should I start preventive treatments?",
        "Would subtle cheek enhancement look natural?",
        "What's the best approach to maintain my current look?",
        "How do I prevent volume loss before it happens?"
      ]
    }
  ];
  
  return reports[Math.floor(Math.random() * reports.length)];
};

const PhotoAnalysisDialog = ({ open, onOpenChange }: PhotoAnalysisDialogProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [reportData, setReportData] = useState<any>(null);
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
      setReportData(null);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);
    
    try {
      // Realistic processing simulation
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      const mockReport = getMockReport();
      setReportData(mockReport);
      
      toast({
        title: "Analysis Complete",
        description: `${mockReport.name} - Score: ${mockReport.overallScore}/100`,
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
    setReportData(null);
    onOpenChange(false);
  };

  const getStatusColor = (color: string) => {
    switch (color) {
      case "green": return "bg-green-600 text-white";
      case "orange": return "bg-orange-500 text-white";
      case "red": return "bg-red-600 text-white";
      default: return "bg-gray-500 text-white";
    }
  };

  const getGradeColor = (color: string) => {
    switch (color) {
      case "green": return "bg-green-50 text-green-800 border-green-400";
      case "orange": return "bg-orange-50 text-orange-800 border-orange-400";
      case "red": return "bg-red-50 text-red-800 border-red-400";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Camera className="h-6 w-6 text-primary" />
            2D Photo Analysis - Comprehensive Facial Assessment
            <span className="ml-2 text-xs bg-blue-500 text-white px-3 py-1 rounded-full flex items-center gap-1 font-bold">
              <Sparkles className="h-3 w-3" />
              DEMO
            </span>
          </DialogTitle>
          <DialogDescription>
            Professional clinical demonstration with comprehensive metrics
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Demo Banner */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-300 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="font-bold text-blue-900 text-sm mb-1 flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Interactive Demo - Professional-Grade Analysis
                </h3>
                <p className="text-xs text-blue-800">
                  Upload any photo to see our comprehensive 10+ metric analysis including IPD, Golden Ratios, Volume Assessment, and Compartment Analysis
                </p>
              </div>
              <div className="ml-4 bg-white rounded px-3 py-1.5 text-xs text-blue-900 font-bold whitespace-nowrap">
                🎬 Video Analysis LIVE • $20
              </div>
            </div>
          </div>

          {!selectedFile ? (
            <div
              className="border-3 border-dashed border-blue-400 rounded-xl p-16 text-center cursor-pointer hover:border-blue-600 hover:bg-blue-50 transition-all duration-300 shadow-lg"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="h-20 w-20 text-blue-600 mx-auto mb-6 animate-bounce" />
              <p className="text-xl font-bold mb-2 text-gray-900">Upload Photo for Comprehensive Analysis</p>
              <p className="text-sm text-gray-600 mb-4">10+ Clinical Metrics • Volume Assessment • Golden Ratios • Compartment Analysis</p>
              <p className="text-xs text-gray-500">JPG, PNG, or WEBP (Max 10MB)</p>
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
              {!reportData ? (
                <div className="space-y-4">
                  {previewUrl && (
                    <div className="relative">
                      <img
                        src={previewUrl}
                        alt="Preview"
                        className="w-full h-96 object-contain rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 shadow-lg border-2 border-gray-200"
                      />
                      <button
                        onClick={() => {
                          setSelectedFile(null);
                          setPreviewUrl(null);
                        }}
                        className="absolute top-4 right-4 bg-white rounded-full p-3 shadow-2xl hover:bg-gray-100 transition-all"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                  )}
                  
                  <Button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="w-full text-lg px-8 py-8 text-white font-bold shadow-lg hover:shadow-xl transition-all"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                        Analyzing 10+ Facial Parameters...
                      </>
                    ) : (
                      <>
                        <Camera className="mr-3 h-6 w-6" />
                        Run Comprehensive Analysis
                      </>
                    )}
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Report Header with Score */}
                  <div className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 text-white rounded-xl p-6 shadow-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-2xl font-bold mb-2">{reportData.name}</h2>
                        <p className="text-sm opacity-90">Comprehensive Facial Analysis Report • Generated {new Date().toLocaleDateString()}</p>
                      </div>
                      <div className="text-center bg-white/20 backdrop-blur-sm rounded-xl px-6 py-4">
                        <div className="text-5xl font-bold">{reportData.overallScore}</div>
                        <div className="text-sm font-semibold mt-1">/ 100</div>
                        <div className="text-xs mt-1 opacity-80">Overall Score</div>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-2 bg-blue-500/30 rounded-lg px-4 py-2">
                      <Sparkles className="h-4 w-4" />
                      <span className="text-xs font-bold">SAMPLE DATA - Demo Report</span>
                    </div>
                  </div>

                  {/* Tabs */}
                  <Tabs defaultValue="clinical" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 h-auto p-1 bg-gray-100">
                      <TabsTrigger value="clinical" className="flex items-center gap-2 py-3 data-[state=active]:bg-white data-[state=active]:shadow-md">
                        <FileText className="h-4 w-4" />
                        <span className="font-semibold">Detailed Clinical Report</span>
                      </TabsTrigger>
                      <TabsTrigger value="patient" className="flex items-center gap-2 py-3 data-[state=active]:bg-white data-[state=active]:shadow-md">
                        <User className="h-4 w-4" />
                        <span className="font-semibold">Patient-Friendly Summary</span>
                      </TabsTrigger>
                      <TabsTrigger value="printable" className="flex items-center gap-2 py-3 data-[state=active]:bg-white data-[state=active]:shadow-md">
                        <Printer className="h-4 w-4" />
                        <span className="font-semibold">Printable Report</span>
                      </TabsTrigger>
                    </TabsList>

                    {/* Tab 1: Clinical Report */}
                    <TabsContent value="clinical" className="space-y-6 mt-6">
                      {/* Findings Table */}
                      <div className="border-3 border-gray-300 rounded-xl overflow-hidden bg-white shadow-lg">
                        <div className="bg-gradient-to-r from-indigo-100 via-blue-100 to-cyan-100 px-6 py-4 border-b-3 border-gray-300">
                          <h3 className="font-bold text-gray-900 text-lg">📊 Comprehensive Findings Overview</h3>
                          <p className="text-xs text-gray-700 mt-1">10 Key Facial Metrics Analyzed</p>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead className="bg-gray-200 border-b-2 border-gray-400">
                              <tr>
                                <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Metric</th>
                                <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Measured Value</th>
                                <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Clinical Status</th>
                                <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Grade</th>
                                <th className="px-4 py-3 text-left text-sm font-bold text-gray-900">Clinical Detail</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                              {reportData.findings.map((finding: any, idx: number) => (
                                <tr key={idx} className="hover:bg-blue-50 transition-colors">
                                  <td className="px-4 py-4 text-sm font-bold text-gray-900">{finding.metric}</td>
                                  <td className="px-4 py-4 text-sm font-semibold text-gray-800">{finding.value}</td>
                                  <td className="px-4 py-4">
                                    <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold shadow-md ${getStatusColor(finding.color)}`}>
                                      {finding.status}
                                    </span>
                                  </td>
                                  <td className="px-4 py-4">
                                    <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-bold border-2 shadow-sm ${getGradeColor(finding.color)}`}>
                                      {finding.grade}
                                    </span>
                                  </td>
                                  <td className="px-4 py-4 text-xs text-gray-600 italic">{finding.detail}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Analysis Summary */}
                      <div className="border-3 border-indigo-300 rounded-xl p-6 bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 shadow-lg">
                        <h3 className="font-bold text-gray-900 mb-3 text-lg flex items-center gap-2">
                          🔬 Informational Summary
                        </h3>
                        <p className="text-sm text-gray-900 leading-relaxed font-medium">{reportData.summary}</p>
                        <div className="mt-3 bg-white border border-blue-200 rounded-lg p-2">
                          <p className="text-xs text-gray-700 italic">
                            ℹ️ This is informational analysis only. Consult qualified medical professionals for clinical diagnosis.
                          </p>
                        </div>
                      </div>

                      {/* Heat Map Visualization - PROMINENT & HIGH */}
                      <div className="border-4 border-purple-400 rounded-xl p-8 bg-gradient-to-br from-purple-100 via-pink-100 to-rose-100 shadow-2xl">
                        <div className="bg-purple-600 text-white rounded-t-lg -mx-8 -mt-8 px-8 py-4 mb-6">
                          <h3 className="font-bold text-2xl text-center flex items-center justify-center gap-3">
                            🎨 Facial Symmetry Heat Map Visualization
                          </h3>
                          <p className="text-sm text-center mt-2 opacity-90">
                            Interactive visualization showing measurement points and symmetry analysis
                          </p>
                        </div>
                        <div className="flex justify-center">
                          <div className="relative" style={{width: '28rem', height: '28rem'}}>
                            <div className="w-full h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white ring-4 ring-purple-300">
                              <div className="w-full h-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center relative">
                                {/* SVG Face Overlay */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <svg viewBox="0 0 200 260" className="w-full h-full opacity-95">
                                    {/* Face outline */}
                                    <ellipse cx="100" cy="130" rx="70" ry="95" fill="none" stroke="white" strokeWidth="3" opacity="0.7"/>
                                    
                                    {/* Measurement points - Enhanced */}
                                    <circle cx="100" cy="50" r="4" fill="yellow" stroke="white" strokeWidth="2"/> {/* Top */}
                                    <circle cx="65" cy="105" r="4" fill="cyan" stroke="white" strokeWidth="2"/> {/* Left eye */}
                                    <circle cx="135" cy="105" r="4" fill="cyan" stroke="white" strokeWidth="2"/> {/* Right eye */}
                                    <circle cx="100" cy="140" r="4" fill="yellow" stroke="white" strokeWidth="2"/> {/* Nose */}
                                    <circle cx="75" cy="165" r="4" fill="cyan" stroke="white" strokeWidth="2"/> {/* Left mouth */}
                                    <circle cx="125" cy="165" r="4" fill="cyan" stroke="white" strokeWidth="2"/> {/* Right mouth */}
                                    <circle cx="100" cy="210" r="4" fill="yellow" stroke="white" strokeWidth="2"/> {/* Chin */}
                                    
                                    {/* IPD line */}
                                    <line x1="65" y1="105" x2="135" y2="105" stroke="cyan" strokeWidth="2" opacity="0.8"/>
                                    <text x="100" y="95" fill="white" fontSize="10" textAnchor="middle" fontWeight="bold">IPD</text>
                                    
                                    {/* Midline */}
                                    <line x1="100" y1="50" x2="100" y2="210" stroke="yellow" strokeWidth="2.5" strokeDasharray="8,4" opacity="0.9"/>
                                    <text x="110" y="130" fill="white" fontSize="10" fontWeight="bold">Midline</text>
                                    
                                    {/* Facial thirds */}
                                    <line x1="40" y1="85" x2="160" y2="85" stroke="lime" strokeWidth="1.5" opacity="0.6" strokeDasharray="4,2"/>
                                    <line x1="40" y1="155" x2="160" y2="155" stroke="lime" strokeWidth="1.5" opacity="0.6" strokeDasharray="4,2"/>
                                    
                                    {/* Golden ratio spiral hint */}
                                    <path d="M 100 140 Q 120 150, 125 165" stroke="gold" strokeWidth="1.5" fill="none" opacity="0.7"/>
                                  </svg>
                                </div>
                                
                                {/* Legend */}
                                <div className="absolute bottom-6 left-6 right-6 bg-black/70 backdrop-blur-md rounded-xl p-4 shadow-lg">
                                  <div className="grid grid-cols-3 gap-3 text-white text-sm font-bold">
                                    <div className="flex items-center gap-2">
                                      <div className="w-4 h-4 rounded-full bg-yellow-400 shadow-lg"></div>
                                      <span>Midline</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <div className="w-4 h-4 rounded-full bg-cyan-400 shadow-lg"></div>
                                      <span>IPD/Widths</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <div className="w-4 h-4 rounded-full bg-lime-400 shadow-lg"></div>
                                      <span>Thirds</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="mt-6 bg-white rounded-lg p-4 shadow-md">
                          <p className="text-sm text-gray-800 text-center font-semibold">
                            📊 Color-coded visualization: Blue→Purple→Pink gradient represents symmetry zones
                          </p>
                          <p className="text-xs text-gray-600 text-center mt-2">
                            White points mark key anthropometric landmarks used in facial analysis
                          </p>
                        </div>
                      </div>

                      {/* Key Observations */}
                      <div className="border-2 border-gray-300 rounded-xl p-5 bg-white shadow-lg">
                        <h3 className="font-bold text-gray-900 mb-4 text-base flex items-center gap-2">
                          🔍 Key Observations
                        </h3>
                        <ul className="space-y-3">
                          {reportData.observations.map((obs: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-3 bg-blue-50 p-3 rounded-lg">
                              <span className="text-blue-600 mt-0.5 text-lg font-bold">▸</span>
                              <span className="text-sm text-gray-900 font-medium flex-1" dangerouslySetInnerHTML={{ __html: obs }} />
                            </li>
                          ))}
                        </ul>
                        <p className="text-xs text-gray-600 italic mt-3">
                          *For informational purposes - medical professionals should interpret in clinical context
                        </p>
                      </div>

                      {/* Supporting Evidence */}
                      <div className="border-2 border-blue-200 rounded-xl p-5 bg-blue-50 shadow-lg">
                        <h3 className="font-bold text-gray-900 mb-4 text-base flex items-center gap-2">
                          📚 Supporting Research Evidence
                        </h3>
                        <ul className="space-y-2">
                          {reportData.evidence.map((ev: string, idx: number) => (
                            <li key={idx} className="text-xs text-gray-800 font-medium leading-relaxed">• {ev}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Q&A */}
                      <div className="border-2 border-purple-200 rounded-xl p-5 bg-purple-50 shadow-lg">
                        <h3 className="font-bold text-gray-900 mb-4 text-base flex items-center gap-2">
                          ❓ Common Patient Questions
                        </h3>
                        <div className="space-y-3">
                          {reportData.questions.map((q: string, idx: number) => (
                            <div key={idx} className="flex items-center gap-3 text-sm text-purple-900 bg-white p-3 rounded-lg hover:shadow-md transition-shadow cursor-pointer font-semibold">
                              <span className="text-xl">❓</span>
                              <span>{q}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Treatment Options */}
                      <div className="border-2 border-green-200 rounded-xl p-5 bg-green-50 shadow-lg">
                        <h3 className="font-bold text-gray-900 mb-4 text-base flex items-center gap-2">
                          💊 Available Options for Professional Consideration
                        </h3>
                        <ul className="space-y-2">
                          {reportData.treatments.map((t: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-3 bg-white p-3 rounded-lg">
                              <span className="text-green-600 text-lg font-bold mt-0.5">•</span>
                              <span className="text-sm text-gray-900 font-medium">{t}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="text-xs text-gray-600 italic mt-3">
                          *Informational purposes only - consult qualified healthcare providers for clinical recommendations
                        </p>
                      </div>
                    </TabsContent>

                    {/* Tab 2: Patient Summary */}
                    <TabsContent value="patient" className="space-y-6 mt-6">
                      {/* Patient-Friendly Disclaimer */}
                      <div className="bg-yellow-50 border-3 border-yellow-400 rounded-xl p-5 shadow-lg">
                        <div className="flex items-start gap-3">
                          <span className="text-3xl">ℹ️</span>
                          <div className="flex-1">
                            <h3 className="font-bold text-yellow-900 text-base mb-2">Important: This is Information Only</h3>
                            <div className="text-sm text-yellow-800 space-y-1">
                              <p>• This demo shows <strong>sample data</strong> to demonstrate our analysis capabilities</p>
                              <p>• This is <strong>NOT medical advice</strong> - it's for informational purposes</p>
                              <p>• Always see a <strong>qualified doctor, dentist, or specialist</strong> for real medical advice</p>
                              <p>• Only healthcare professionals can diagnose and recommend treatment</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="border-3 border-blue-300 rounded-xl p-8 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-xl">
                        <h3 className="font-bold text-gray-900 mb-5 text-2xl">Your Results</h3>
                        <ul className="space-y-4">
                          {reportData.patientSummary.results.map((r: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-3 bg-white p-4 rounded-lg shadow-md">
                              <span className="text-green-500 text-2xl mt-1">✓</span>
                              <span className="text-base text-gray-900 font-medium" dangerouslySetInnerHTML={{ __html: r }} />
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="border-2 border-indigo-200 rounded-xl p-6 bg-white shadow-lg">
                        <h3 className="font-bold text-gray-900 mb-4 text-xl">What This Means</h3>
                        <ul className="space-y-3">
                          {reportData.patientSummary.meaning.map((m: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-3 bg-indigo-50 p-3 rounded-lg">
                              <span className="text-indigo-600 text-lg">•</span>
                              <span className="text-sm text-gray-800 font-medium">{m}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="border-2 border-yellow-300 rounded-xl p-6 bg-yellow-50 shadow-lg">
                        <h3 className="font-bold text-gray-900 mb-4 text-xl">Important Notes</h3>
                        <ul className="space-y-3">
                          {reportData.patientSummary.notes.map((n: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-3 bg-white p-3 rounded-lg">
                              <span className="text-yellow-600 text-lg">•</span>
                              <span className="text-sm text-gray-800 font-medium">{n}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Heat Map in Patient Tab Too */}
                      <div className="border-3 border-purple-300 rounded-xl p-6 bg-gradient-to-br from-purple-50 to-pink-50 shadow-xl">
                        <h3 className="font-bold text-gray-900 mb-4 text-lg text-center">Visual Analysis Map</h3>
                        <div className="flex justify-center">
                          <div className="relative w-80 h-80">
                            <div className="w-full h-full rounded-xl overflow-hidden shadow-2xl border-4 border-white">
                              <div className="w-full h-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center relative">
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <svg viewBox="0 0 200 260" className="w-full h-full opacity-90">
                                    <ellipse cx="100" cy="130" rx="70" ry="95" fill="none" stroke="white" strokeWidth="3" opacity="0.7"/>
                                    <circle cx="100" cy="50" r="4" fill="yellow" stroke="white" strokeWidth="2"/>
                                    <circle cx="65" cy="105" r="4" fill="cyan" stroke="white" strokeWidth="2"/>
                                    <circle cx="135" cy="105" r="4" fill="cyan" stroke="white" strokeWidth="2"/>
                                    <circle cx="100" cy="140" r="4" fill="yellow" stroke="white" strokeWidth="2"/>
                                    <circle cx="75" cy="165" r="4" fill="cyan" stroke="white" strokeWidth="2"/>
                                    <circle cx="125" cy="165" r="4" fill="cyan" stroke="white" strokeWidth="2"/>
                                    <circle cx="100" cy="210" r="4" fill="yellow" stroke="white" strokeWidth="2"/>
                                    <line x1="65" y1="105" x2="135" y2="105" stroke="cyan" strokeWidth="2" opacity="0.8"/>
                                    <line x1="100" y1="50" x2="100" y2="210" stroke="yellow" strokeWidth="2.5" strokeDasharray="8,4" opacity="0.9"/>
                                    <line x1="40" y1="85" x2="160" y2="85" stroke="lime" strokeWidth="1.5" opacity="0.6" strokeDasharray="4,2"/>
                                    <line x1="40" y1="155" x2="160" y2="155" stroke="lime" strokeWidth="1.5" opacity="0.6" strokeDasharray="4,2"/>
                                  </svg>
                                </div>
                                <div className="absolute bottom-2 left-2 right-2 bg-black/50 backdrop-blur-sm rounded p-2">
                                  <p className="text-white text-xs font-bold text-center">Facial Symmetry Visualization</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    {/* Tab 3: Printable */}
                    <TabsContent value="printable" className="space-y-6 mt-6">
                      <div className="bg-white border-3 border-gray-400 rounded-xl p-10 shadow-2xl space-y-6">
                        <div className="text-center border-b-2 pb-6">
                          <h2 className="text-3xl font-bold text-gray-900">Comprehensive Facial Analysis Report</h2>
                          <p className="text-base text-gray-700 mt-2 font-semibold">{reportData.name}</p>
                          <p className="text-sm text-gray-600 mt-3">Report Date: {new Date().toLocaleDateString()} | Overall Score: {reportData.overallScore}/100</p>
                        </div>

                        <div>
                          <h3 className="font-bold text-gray-900 mb-3 text-lg">Summary of Findings</h3>
                          <div className="grid grid-cols-2 gap-3 text-sm">
                            {reportData.findings.map((f: any, idx: number) => (
                              <div key={idx} className="bg-gray-50 p-2 rounded">
                                <strong>{f.metric}:</strong> {f.value} - {f.status}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h3 className="font-bold text-gray-900 mb-3 text-lg">Clinical Interpretation</h3>
                          <p className="text-sm text-gray-800 leading-relaxed">{reportData.summary}</p>
                        </div>

                        <div>
                          <h3 className="font-bold text-gray-900 mb-3 text-lg">Key Observations</h3>
                          <ul className="space-y-2 text-sm text-gray-800">
                            {reportData.observations.map((obs: string, idx: number) => (
                              <li key={idx} dangerouslySetInnerHTML={{ __html: `• ${obs}` }} />
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="font-bold text-gray-900 mb-3 text-lg">Available Options for Professional Consideration</h3>
                          <ul className="space-y-1 text-sm text-gray-800">
                            {reportData.treatments.map((t: string, idx: number) => (
                              <li key={idx}>• {t}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="border-t-2 border-red-300 pt-4 bg-red-50 rounded p-3">
                          <p className="text-xs text-red-900 font-bold mb-2">⚕️ MEDICAL DISCLAIMER:</p>
                          <p className="text-xs text-red-800">
                            This demo report is for informational purposes only and does NOT constitute medical advice, diagnosis, or treatment. Always consult qualified medical professionals for clinical evaluation and recommendations.
                          </p>
                        </div>

                        <div className="border-t-2 pt-4">
                          <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-4">
                            <Printer className="mr-2 h-5 w-5" />
                            Print Report
                          </Button>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>

                  {/* CTA Banner */}
                  <div className="bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500 text-white rounded-xl p-6 shadow-2xl">
                    <div className="flex items-center gap-4">
                      <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl">
                        <Zap className="h-8 w-8" />
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-lg mb-1">
                          Ready for Real AI-Powered Analysis?
                        </p>
                        <p className="text-sm opacity-90">
                          Video Analysis is LIVE with clinical-grade AI • Instant results • Only $20
                        </p>
                      </div>
                      <Button
                        onClick={() => onOpenChange(false)}
                        className="bg-white text-green-600 hover:bg-gray-100 font-bold px-6 py-6 text-base shadow-xl"
                      >
                        Try Video Analysis →
                      </Button>
                    </div>
                  </div>

                  <Button
                    onClick={() => {
                      setSelectedFile(null);
                      setPreviewUrl(null);
                      setReportData(null);
                    }}
                    className="w-full border-2 border-gray-400 bg-white text-gray-900 hover:bg-gray-100 font-bold py-4"
                  >
                    Try Another Photo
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
