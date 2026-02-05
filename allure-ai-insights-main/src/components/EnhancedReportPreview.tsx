import React, { useState } from "react";
import { CheckCircle, Eye, Scan, Smile, Hexagon, Award, Shield, Star, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import ReliabilityChip from "./ReliabilityChip";

const EnhancedReportPreview = () => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [hoveredMetric, setHoveredMetric] = useState<number | null>(null);

  // Sample metrics data
  const metrics = [
    {
      label: "Facial Symmetry",
      value: 94,
      unit: "%",
      status: "excellent",
      comparison: "Top 10% for age group",
      detail: "Bilateral measurements within 2mm variance",
      color: "from-cyan-500 to-blue-500"
    },
    {
      label: "Proportion Score",
      value: 91,
      unit: "/100",
      status: "very-good",
      comparison: "Well-balanced facial thirds",
      detail: "Golden ratio compliance: 87%",
      color: "from-violet-500 to-purple-500"
    },
    {
      label: "Landmark Confidence",
      value: 98,
      unit: "%",
      status: "excellent",
      comparison: "491/491 landmarks detected",
      detail: "Clinical-grade reliability achieved",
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
    <div className="w-full max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md rounded-t-xl border border-white/30 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
            <div className="w-3 h-3 rounded-full bg-green-400/80" />
          </div>
          <div className="h-4 w-px bg-border" />
          <span className="text-sm font-medium text-muted-foreground">Analysis Report #2948</span>
        </div>
        <ReliabilityChip tier="A" label="Clinical Grade" />
      </div>

      {/* Main Content */}
      <div className="bg-gradient-to-br from-white via-white to-gray-50/50 backdrop-blur-md rounded-b-xl border-x border-b border-white/30 shadow-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
          {/* Left: Face Visualization */}
          <div className="lg:col-span-2 p-8 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border-b lg:border-b-0 lg:border-r border-gray-200">
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden border-2 border-white/50 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 shadow-lg">
              {/* Face silhouette placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-48 h-64">
                  {/* Face outline */}
                  <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 200 280" fill="none">
                    <ellipse cx="100" cy="140" rx="80" ry="120" stroke="currentColor" strokeWidth="2" className="text-slate-400" />
                  </svg>
                  
                  {/* 491 Landmarks visualization - distributed pattern */}
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 280">
                    {/* Generate landmark points in realistic facial distribution */}
                    {/* Eyes region (98 points) */}
                    {Array.from({ length: 98 }).map((_, i) => {
                      const angle = (i / 98) * Math.PI * 2;
                      const radius = 15 + (i % 3) * 3;
                      const eyeOffset = i < 49 ? -30 : 30;
                      return (
                        <circle
                          key={`eye-${i}`}
                          cx={100 + eyeOffset + Math.cos(angle) * radius}
                          cy={80 + Math.sin(angle) * radius * 0.6}
                          r="1.2"
                          className="fill-cyan-400 animate-pulse"
                          style={{
                            filter: 'drop-shadow(0 0 2px rgba(59, 220, 255, 0.8))',
                            animationDelay: `${i * 0.02}s`,
                            animationDuration: '2s'
                          }}
                        />
                      );
                    })}
                    
                    {/* Nose region (112 points) */}
                    {Array.from({ length: 112 }).map((_, i) => {
                      const y = 90 + (i / 112) * 50;
                      const x = 100 + Math.sin(i * 0.3) * (8 - (i / 112) * 6);
                      return (
                        <circle
                          key={`nose-${i}`}
                          cx={x}
                          cy={y}
                          r="1.2"
                          className="fill-violet-400 animate-pulse"
                          style={{
                            filter: 'drop-shadow(0 0 2px rgba(168, 85, 247, 0.8))',
                            animationDelay: `${i * 0.015}s`,
                            animationDuration: '2.2s'
                          }}
                        />
                      );
                    })}
                    
                    {/* Mouth region (156 points) */}
                    {Array.from({ length: 156 }).map((_, i) => {
                      const angle = (i / 156) * Math.PI;
                      const radius = 25 + (i % 4) * 3;
                      return (
                        <circle
                          key={`mouth-${i}`}
                          cx={100 + Math.cos(angle + Math.PI) * radius}
                          cy={175 + Math.sin(angle + Math.PI) * radius * 0.5}
                          r="1.2"
                          className="fill-magenta-400 animate-pulse"
                          style={{
                            filter: 'drop-shadow(0 0 2px rgba(236, 72, 153, 0.8))',
                            animationDelay: `${i * 0.01}s`,
                            animationDuration: '2.5s'
                          }}
                        />
                      );
                    })}
                    
                    {/* Face contour (125 points) */}
                    {Array.from({ length: 125 }).map((_, i) => {
                      const angle = (i / 125) * Math.PI * 2;
                      const radius = 75 + Math.sin(angle * 2) * 5;
                      return (
                        <circle
                          key={`contour-${i}`}
                          cx={100 + Math.cos(angle) * radius}
                          cy={140 + Math.sin(angle) * radius * 1.5}
                          r="1"
                          className="fill-blue-400 animate-pulse"
                          style={{
                            filter: 'drop-shadow(0 0 1px rgba(96, 165, 250, 0.7))',
                            animationDelay: `${i * 0.012}s`,
                            animationDuration: '2.8s'
                          }}
                        />
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* Info badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-sm rounded-lg p-3 text-xs text-white border border-white/20">
                <div className="flex items-center justify-between">
                  <span className="font-medium">491 Landmarks Detected</span>
                  <span className="text-green-400 flex items-center gap-1">
                    <CheckCircle className="h-4 w-4" />
                    Clinical Grade
                  </span>
                </div>
              </div>
            </div>

            {/* Landmark Breakdown */}
            <div className="mt-6 bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-5 text-white shadow-xl">
              <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <Scan className="h-4 w-4" />
                Landmark Detection Coverage
              </h3>
              
              <div className="space-y-3">
                {landmarkRegions.map((region) => (
                  <div key={region.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2">
                        {region.color === 'cyan' && <Eye className="h-3.5 w-3.5 text-cyan-400" />}
                        {region.color === 'violet' && <Scan className="h-3.5 w-3.5 text-violet-400" />}
                        {region.color === 'magenta' && <Smile className="h-3.5 w-3.5 text-magenta-400" />}
                        {region.color === 'blue' && <Hexagon className="h-3.5 w-3.5 text-blue-400" />}
                        {region.name}
                      </span>
                      <span className="font-mono font-medium">{region.count} pts</span>
                    </div>
                    <div className="h-1.5 bg-slate-700/50 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-${region.color}-400 transition-all duration-1000`}
                        style={{ width: `${region.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="mt-4 flex items-center justify-between p-3 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                <span className="text-sm font-semibold">Total Detection</span>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">491</span>
                  <CheckCircle className="h-5 w-5 text-green-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Metrics & Analysis */}
          <div className="lg:col-span-3 p-8">
            {/* Executive Summary */}
            <div className="mb-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Executive Summary</h2>
                  <p className="text-sm text-gray-600">Clinical-grade facial analysis based on 491 landmarks</p>
                </div>
                
                {/* Overall Score - Circular */}
                <div className="relative w-24 h-24">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="none"
                      className="text-gray-200"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="url(#gradient)"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      strokeDashoffset={`${2 * Math.PI * 40 * (1 - 0.92)}`}
                      className="transition-all duration-1000"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3BDCFF" />
                        <stop offset="50%" stopColor="#A855F7" />
                        <stop offset="100%" stopColor="#EC4899" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-gray-900">92</span>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="flex items-center gap-2 flex-wrap mb-6">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200">
                  <Shield className="h-3.5 w-3.5 text-blue-600" />
                  <span className="text-xs font-medium text-blue-900">HIPAA Compliant</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-50 border border-green-200">
                  <CheckCircle className="h-3.5 w-3.5 text-green-600" />
                  <span className="text-xs font-medium text-green-900">Clinical Grade</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-50 border border-purple-200">
                  <Award className="h-3.5 w-3.5 text-purple-600" />
                  <span className="text-xs font-medium text-purple-900">500+ Clinics</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200">
                  <Star className="h-3.5 w-3.5 text-amber-600" />
                  <span className="text-xs font-medium text-amber-900">98% Accuracy</span>
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {metrics.map((metric, index) => (
                <div
                  key={metric.label}
                  onMouseEnter={() => setHoveredMetric(index)}
                  onMouseLeave={() => setHoveredMetric(null)}
                  className={cn(
                    "group relative p-5 rounded-xl bg-white border-2 transition-all duration-300 cursor-pointer",
                    hoveredMetric === index
                      ? "border-gray-300 shadow-xl scale-105 ring-4 ring-gray-100"
                      : "border-gray-200 shadow-md hover:shadow-lg"
                  )}
                >
                  {/* Status indicator */}
                  <div className="absolute top-3 right-3">
                    <div className={cn(
                      "flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full",
                      metric.status === 'excellent' ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                    )}>
                      <CheckCircle className="h-3 w-3" />
                      <span>{metric.status === 'excellent' ? 'Excellent' : 'Good'}</span>
                    </div>
                  </div>

                  {/* Metric value */}
                  <div className="mb-3 mt-2">
                    <span className={cn(
                      "text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r",
                      metric.color
                    )}>
                      {metric.value}
                    </span>
                    <span className="text-lg text-gray-500 ml-1">{metric.unit}</span>
                  </div>

                  {/* Label */}
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">{metric.label}</h4>

                  {/* Progress bar */}
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-3">
                    <div 
                      className={cn(
                        "h-full bg-gradient-to-r transition-all duration-700",
                        metric.color,
                        hoveredMetric === index ? "opacity-100" : "opacity-80"
                      )}
                      style={{ width: `${metric.value}%` }}
                    />
                  </div>

                  {/* Comparison text */}
                  <p className="text-xs text-gray-600 mb-1">{metric.comparison}</p>

                  {/* Detail (shows on hover) */}
                  <div className={cn(
                    "text-xs text-gray-500 transition-all duration-300 mt-2 pt-2 border-t border-gray-200",
                    hoveredMetric === index ? "opacity-100 max-h-20" : "opacity-0 max-h-0 overflow-hidden"
                  )}>
                    {metric.detail}
                  </div>
                </div>
              ))}
            </div>

            {/* Detailed Measurements (Collapsible) */}
            <div className="space-y-3">
              {detailedMeasurements.map((section) => (
                <div
                  key={section.id}
                  className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  <button
                    onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-semibold text-gray-900 text-sm">{section.title}</span>
                    {expandedSection === section.id ? (
                      <ChevronUp className="h-5 w-5 text-gray-500" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-500" />
                    )}
                  </button>

                  {expandedSection === section.id && (
                    <div className="px-4 pb-4 space-y-3 border-t border-gray-100 pt-3">
                      {section.items.map((item) => (
                        <div key={item.label} className="flex items-center justify-between group">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm text-gray-700">{item.label}</span>
                              {item.status === 'optimal' && (
                                <CheckCircle className="h-4 w-4 text-green-500" />
                              )}
                              {item.status === 'slight-deviation' && (
                                <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                                  Slight variation
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                                <div
                                  className={cn(
                                    "h-full transition-all duration-500",
                                    item.status === 'optimal' ? "bg-green-500" : "bg-amber-500"
                                  )}
                                  style={{ width: `${(item.value / (item.label.includes('Third') ? 40 : 100)) * 100}%` }}
                                />
                              </div>
                              <span className="text-sm font-mono font-semibold text-gray-900 min-w-[60px] text-right">
                                {item.value}{item.unit}
                              </span>
                            </div>
                            {item.target && (
                              <span className="text-xs text-gray-500 mt-1">Target: {item.target}</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Clinical Note */}
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-900">
                <strong>Clinical Note:</strong> This analysis is based on 491 facial landmarks with clinical-grade precision.
                All measurements maintain reliability gating standards (V9) for consultation-grade assessments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedReportPreview;

