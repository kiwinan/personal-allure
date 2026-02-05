import React, { useState } from "react";
import { CheckCircle, Eye, Scan, Smile, Hexagon, Award, Shield, Star, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import ReliabilityChip from "./ReliabilityChip";
import LandmarkVideoVisualization from "./LandmarkVideoVisualization";

const EnhancedReportPreview = () => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [hoveredMetric, setHoveredMetric] = useState<number | null>(null);

  // Clinical measurements data (Facial + Dental)
  const metrics = [
    {
      label: "IPD (Interpupillary Distance)",
      value: 62,
      unit: "mm",
      status: "excellent",
      comparison: "Calibration-grade precision",
      detail: "Used for all facial measurements calibration",
      color: "from-cyan-500 to-blue-500"
    },
    {
      label: "Facial vs Dental Midline Δ",
      value: 1.2,
      unit: "mm",
      status: "optimal",
      comparison: "Within orthodontic norms (0-2mm)",
      detail: "Dental alignment assessment for smile design",
      color: "from-violet-500 to-purple-500"
    },
    {
      label: "Nasolabial Angle",
      value: 102,
      unit: "°",
      status: "excellent",
      comparison: "Ideal range 90-110° (rhinoplasty planning)",
      detail: "Profile analysis for surgical planning",
      color: "from-magenta-500 to-pink-500"
    }
  ];

  const landmarkRegions = [
    { name: "Eyes Region", count: 98, color: "cyan", percentage: 100 },
    { name: "Nose Region", count: 112, color: "violet", percentage: 100 },
    { name: "Mouth Region", count: 156, color: "magenta", percentage: 100 },
    { name: "Face Contour", count: 125, color: "blue", percentage: 100 }
  ];

  const detailedMeasurements = [
    {
      id: "symmetry",
      title: "Facial Symmetry Analysis",
      items: [
        { label: "Vertical Symmetry", value: 94, unit: "%", status: "optimal" },
        { label: "Horizontal Balance", value: 91, unit: "%", status: "optimal" },
        { label: "Bilateral Variance", value: 1.8, unit: "mm", status: "optimal" }
      ]
    },
    {
      id: "proportions",
      title: "Proportional Assessment",
      items: [
        { label: "Upper Third", value: 32, unit: "%", status: "optimal", target: "33%" },
        { label: "Middle Third", value: 35, unit: "%", status: "slight-deviation", target: "33%" },
        { label: "Lower Third", value: 33, unit: "%", status: "optimal", target: "33%" }
      ]
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto heroCard">
      <div className="heroCardContent">
      {/* Header Bar - Theme Aware */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border/40 bg-muted/20 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400/80 shadow-sm" />
            <div className="w-3 h-3 rounded-full bg-yellow-400/80 shadow-sm" />
            <div className="w-3 h-3 rounded-full bg-green-400/80 shadow-sm" />
          </div>
          <div className="h-4 w-px bg-border/60" />
          <span className="text-sm font-medium text-foreground/80 tracking-tight">Clinical Analysis Report #2948</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-medium border border-emerald-500/20">
            Facial + Dental
          </span>
          <ReliabilityChip tier="A" label="Consultation-grade" />
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-12 gap-0">
          {/* Left: Face Visualization - Real Video with Landmark Overlays - LARGER for visibility */}
          <div className="col-span-12 md:col-span-5 p-6 md:p-8">
            <LandmarkVideoVisualization
              videoSrc="/videos/landmarks/cropped-landmarks.mp4"
              className="border border-border/30 shadow-xl hover:shadow-2xl transition-shadow duration-300"
            />
            
            {/* Clinical Analysis - What Doctors Actually Want */}
            <div className="mt-6 pt-4 border-t border-border/20">
              <h3 className="text-sm font-semibold mb-4 flex items-center gap-2 text-foreground/80">
                <Hexagon className="h-4 w-4 text-prism-cyan" />
                Clinical Assessment
              </h3>
              
              <div className="space-y-3">
                {/* Face Shape Analysis */}
                <div className="p-3 bg-prism-cyan/5 rounded-lg border border-prism-cyan/20">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-foreground/80">Face Shape</span>
                    <span className="text-xs font-semibold text-prism-cyan">Oval</span>
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    Youth triangle preserved • Golden ratio: 92%
                  </div>
                </div>

                {/* Volume Loss Analysis */}
                <div className="p-3 bg-prism-violet/5 rounded-lg border border-prism-violet/20">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-foreground/80">Volume Assessment</span>
                    <span className="text-xs font-semibold text-emerald-600">Minimal Loss</span>
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    Well-defined contours • Preserved malar fullness
                  </div>
                </div>

                {/* Compartment Analysis */}
                <div className="p-3 bg-prism-magenta/5 rounded-lg border border-prism-magenta/20">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-foreground/80">Fat Compartments</span>
                    <span className="text-xs font-semibold text-prism-magenta">Balanced</span>
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    Malar: Optimal • Buccal: Normal • Periorbital: Well-supported
                  </div>
                </div>
              </div>

              {/* AI Confidence Badge */}
              <div className="mt-4 p-2 bg-muted/20 rounded-lg border border-border/30 text-center">
                <div className="text-xs text-muted-foreground">AI Confidence</div>
                <div className="text-lg font-bold text-foreground flex items-center justify-center gap-2">
                  98%
                  <CheckCircle className="h-4 w-4 text-emerald-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Metrics & Analysis */}
          <div className="col-span-12 md:col-span-7 p-8">
              {/* Executive Summary */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <div className="space-y-1">
                  <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">Facial Harmony Index</h3>
                  <p className="text-sm text-muted-foreground font-medium flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    AI-Verified Clinical Assessment
                  </p>
                </div>
                <div className="relative group cursor-help">
                  <div className="h-16 w-16 rounded-full bg-prism-cyan/10 flex flex-col items-center justify-center text-prism-cyan-text ring-1 ring-prism-cyan/40 shadow-[0_0_20px_rgba(59,220,255,0.3)] hover:ring-2 hover:shadow-[0_0_30px_rgba(59,220,255,0.4)] transition-all">
                    <span className="font-bold text-2xl">98</span>
                    <span className="text-[10px] opacity-70">/100</span>
                  </div>
                </div>
              </div>

              {/* Top 3 Drivers */}
              <div className="flex flex-wrap gap-2 mb-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-prism-cyan/10 border border-prism-cyan/20 text-xs font-medium">
                  <span className="text-foreground/80">Primary: Midface balance</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-prism-violet/10 border border-prism-violet/20 text-xs font-medium">
                  <Eye className="h-3 w-3 text-prism-violet" />
                  <span className="text-foreground/80">Secondary: Periorbital symmetry</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-prism-magenta/10 border border-prism-magenta/20 text-xs font-medium">
                  <span className="text-foreground/80">Character: Jaw definition</span>
                </div>
              </div>

            {/* Clinical Measurements (Facial + Dental) */}
            <div className="grid grid-cols-1 gap-4">
              {/* Facial Measurements */}
              <div className="bg-slate-100 dark:bg-muted/30 rounded-xl p-4 border border-slate-200 dark:border-border shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-semibold text-sm flex items-center gap-2">
                    <Scan className="h-4 w-4 text-prism-cyan" />
                    Facial Measurements
                  </h4>
                  <span className="text-xs text-muted-foreground">6 of 15</span>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "IPD (Interpupillary Distance)", val: "62mm", range: "58-68mm", icon: Eye },
                    { label: "Bizygomatic Width", val: "132mm", range: "120-145mm", icon: Hexagon },
                    { label: "Alar Width", val: "35mm", range: "32-38mm", icon: Scan },
                    { label: "Mouth Width", val: "51mm", range: "48-55mm", icon: Smile },
                    { label: "Philtrum Length", val: "14mm", range: "13-20mm", icon: Scan },
                    { label: "Forehead Height", val: "58mm", range: "50-65mm", icon: Scan }
                  ].map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <div key={i} className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-2 flex-1">
                          <Icon className="h-3.5 w-3.5 text-prism-cyan/60" />
                          <span className="font-medium">{item.label}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground text-[10px]">{item.range}</span>
                          <span className="font-mono font-semibold text-prism-cyan">{item.val}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Dental + Orthodontic Measurements */}
              <div className="bg-emerald-50 dark:bg-emerald-950/20 rounded-xl p-4 border border-emerald-200 dark:border-emerald-800/40 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-semibold text-sm flex items-center gap-2">
                    <Smile className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    Dental Analysis
                  </h4>
                  <span className="text-xs text-emerald-600 dark:text-emerald-400">Unique to IrisAthena</span>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Facial vs Dental Midline Δ", val: "1.2mm", range: "0-2mm", status: "optimal" },
                    { label: "Gingival Display (Smile)", val: "1.0mm", range: "-2 to +2mm", status: "optimal" },
                    { label: "Buccal Corridor", val: "15%", range: "10-20%", status: "normal" }
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2 flex-1">
                        <div className={`w-1.5 h-1.5 rounded-full ${item.status === 'optimal' ? 'bg-emerald-500' : 'bg-blue-500'}`} />
                        <span className="font-medium">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground text-[10px]">{item.range}</span>
                        <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">{item.val}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* View All Button */}
              <button className="w-full py-2 text-xs text-prism-cyan hover:text-prism-cyan-text font-medium flex items-center justify-center gap-1 transition-colors bg-muted/20 hover:bg-muted/40 rounded-lg border border-border/30">
                <span>+ 6 more measurements (Profile, Smile, Angles)</span>
                <span className="text-[10px]">→</span>
              </button>
            </div>

            {/* QC Strip */}
            <div className="mt-6 pt-4 border-t border-border/20">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-emerald-500" />
                  <span className="text-muted-foreground">Capture:</span>
                  <span className="font-medium text-foreground/80">Grade A (Good lighting, frontal)</span>
                </div>
                <div className="h-3 w-px bg-border/40" />
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-prism-cyan" />
                  <span className="text-muted-foreground">Scope:</span>
                  <span className="font-medium text-foreground/80">Consultation-grade (not dosing-grade)</span>
                </div>
                <div className="h-3 w-px bg-border/40" />
                <div className="flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-prism-violet" />
                  <span className="text-muted-foreground">Evidence:</span>
                  <span className="font-medium text-foreground/80">Reliability-gated outputs</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default EnhancedReportPreview;

