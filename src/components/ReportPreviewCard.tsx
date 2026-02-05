import React from "react";
import { Info, Eye, Grid3x3, Smile, Triangle, Sparkles } from "lucide-react";
import ReliabilityChip from "./ReliabilityChip";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const ReportPreviewCard = () => {
    const [showScanner, setShowScanner] = React.useState(false);

    React.useEffect(() => {
        // One-time scanner reveal on mount
        const timer = setTimeout(() => setShowScanner(true), 500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="heroCard w-full max-w-4xl mx-auto">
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
                        <span className="text-sm font-medium text-foreground/80 tracking-tight">Analysis Report #2948</span>
                    </div>
                    <ReliabilityChip tier="A" label="Consultation-grade" />
                </div>

                {/* Content Mockup */}
                <div className="grid grid-cols-12 gap-0">
                    {/* Sidebar */}
                    <div className="col-span-3 bg-secondary/20 border-r border-border/40 p-4 space-y-4 hidden md:block">
                        <div className="h-2 w-24 bg-foreground/10 rounded animate-pulse" />
                        <div className="space-y-2 pt-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="h-8 w-full rounded-md bg-background/40 border border-transparent hover:border-prism-cyan/20 hover:bg-background/60 transition-all cursor-default" />
                            ))}
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="col-span-12 md:col-span-9 p-8">
                        <div className="flex items-center justify-between mb-4">
                            <div className="space-y-1">
                                <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">Facial Harmony Index</h3>
                                <p className="text-sm text-muted-foreground font-medium flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    AI-Verified Clinical Assessment
                                </p>
                            </div>
                            <TooltipProvider delayDuration={150}>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <div className="relative group cursor-help">
                                            <div className="h-16 w-16 rounded-full bg-prism-cyan/10 flex flex-col items-center justify-center text-prism-cyan-text ring-1 ring-prism-cyan/40 shadow-[0_0_20px_rgba(59,220,255,0.3)] hover:ring-2 hover:shadow-[0_0_30px_rgba(59,220,255,0.4)] transition-all">
                                                <span className="font-bold text-2xl">98</span>
                                                <span className="text-[10px] opacity-70">/100</span>
                                            </div>
                                            <Info className="absolute -top-1 -right-1 h-4 w-4 text-prism-cyan opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                    </TooltipTrigger>
                                    <TooltipContent side="left" className="max-w-xs text-sm">
                                        <p className="font-medium mb-1">Consultation-Grade Snapshot</p>
                                        <p className="text-muted-foreground text-xs">
                                            Composite of proportion + symmetry + landmark consistency. 
                                            High scores indicate strong proportional harmony in this capture. 
                                            Interpretation is adjusted by reliability gating. Not diagnostic.
                                        </p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        </div>

                        {/* Top 3 Drivers - NEW */}
                        <div className="flex flex-wrap gap-2 mb-6">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-prism-cyan/10 border border-prism-cyan/20 text-xs font-medium">
                                <Sparkles className="h-3 w-3 text-prism-cyan" />
                                <span className="text-foreground/80">Primary: Midface balance</span>
                            </div>
                            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-prism-violet/10 border border-prism-violet/20 text-xs font-medium">
                                <Eye className="h-3 w-3 text-prism-violet" />
                                <span className="text-foreground/80">Secondary: Periorbital symmetry</span>
                            </div>
                            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-prism-magenta/10 border border-prism-magenta/20 text-xs font-medium">
                                <Triangle className="h-3 w-3 text-prism-magenta" />
                                <span className="text-foreground/80">Character: Jaw definition</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="aspect-[4/3] rounded-lg bg-muted/60 relative overflow-hidden group border border-border/40">
                                <div className="absolute inset-0 bg-gradient-to-tr from-prism-cyan/5 to-prism-violet/5" />
                                
                                {/* Face Outline */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-40 border border-prism-cyan/40 rounded-full opacity-60" />
                                
                                {/* Landmark Dots */}
                                <div className="absolute top-[40%] left-[35%] w-2 h-2 bg-prism-cyan rounded-full shadow-[0_0_10px_rgba(59,220,255,0.8)] animate-pulse" />
                                <div className="absolute top-[40%] right-[35%] w-2 h-2 bg-prism-cyan rounded-full shadow-[0_0_10px_rgba(59,220,255,0.8)] animate-pulse delay-75" />
                                <div className="absolute top-[35%] left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-prism-violet/80 rounded-full shadow-[0_0_8px_rgba(139,92,246,0.6)] animate-pulse delay-100" />
                                <div className="absolute top-[55%] left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-prism-magenta/80 rounded-full shadow-[0_0_8px_rgba(236,72,153,0.6)] animate-pulse delay-150" />
                                <div className="absolute bottom-[30%] left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-prism-magenta/80 rounded-full shadow-[0_0_8px_rgba(236,72,153,0.6)] animate-pulse delay-200" />
                                
                                {/* Measurement Lines - Reveal Animation */}
                                <div className={`absolute inset-0 transition-opacity duration-1000 ${showScanner ? 'opacity-100' : 'opacity-0'}`}>
                                    {/* IPD Line (Horizontal across eyes) */}
                                    <div className="absolute top-[40%] left-[30%] right-[30%] h-[1px] bg-gradient-to-r from-transparent via-prism-cyan to-transparent">
                                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1 bg-prism-cyan rounded-full" />
                                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-1 bg-prism-cyan rounded-full" />
                                    </div>
                                    
                                    {/* Facial Thirds (Horizontal guides) */}
                                    <div className="absolute top-[28%] left-[25%] right-[25%] h-[1px] bg-gradient-to-r from-transparent via-prism-violet/40 to-transparent" />
                                    <div className="absolute top-[50%] left-[25%] right-[25%] h-[1px] bg-gradient-to-r from-transparent via-prism-violet/40 to-transparent" />
                                    <div className="absolute top-[72%] left-[25%] right-[25%] h-[1px] bg-gradient-to-r from-transparent via-prism-violet/40 to-transparent" />
                                    
                                    {/* Jawline Arc */}
                                    <svg className="absolute bottom-[22%] left-1/2 -translate-x-1/2 w-28 h-14" viewBox="0 0 100 50">
                                        <path
                                            d="M 10 10 Q 50 40, 90 10"
                                            fill="none"
                                            stroke="rgba(236, 72, 153, 0.5)"
                                            strokeWidth="1"
                                            className="animate-pulse"
                                        />
                                    </svg>
                                </div>
                                
                                {/* Mouth */}
                                <div className="absolute bottom-[30%] left-1/2 -translate-x-1/2 w-12 h-1 bg-prism-magenta/60 rounded-full shadow-[0_0_8px_rgba(236,72,153,0.5)]" />
                                
                                {/* Scanner Badge */}
                                <div className="absolute bottom-2 right-2 text-[10px] text-muted-foreground/60 font-mono flex items-center gap-1">
                                    <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
                                    247 landmarks
                                </div>
                            </div>

                            {/* Facial Analysis */}
                            <div className="bg-slate-100 dark:bg-muted/30 rounded-xl p-4 border border-slate-200 dark:border-border shadow-sm">
                                <div className="flex justify-between items-center mb-4">
                                    <h4 className="font-semibold text-sm">Key Metrics</h4>
                                    <span className="text-xs text-muted-foreground">6 of 37</span>
                                </div>
                                <div className="space-y-3">
                                    {[
                                        { label: "Eye Symmetry", val: 92, color: "from-prism-cyan to-prism-violet", icon: Eye },
                                        { label: "Facial Proportions", val: 88, color: "from-prism-violet to-prism-magenta", icon: Grid3x3 },
                                        { label: "Jawline Definition", val: 95, color: "from-prism-magenta to-prism-cyan", icon: Triangle },
                                        { label: "Nasal Balance", val: 94, color: "from-prism-cyan to-prism-violet", icon: Triangle },
                                        { label: "Smile Harmony", val: 91, color: "from-prism-violet to-prism-magenta", icon: Smile },
                                        { label: "Facial Thirds", val: 89, color: "from-prism-magenta to-prism-cyan", icon: Grid3x3 }
                                    ].map((item, i) => {
                                        const Icon = item.icon;
                                        return (
                                            <div key={i} className="space-y-1.5">
                                                <div className="flex justify-between text-xs font-medium items-center">
                                                    <div className="flex items-center gap-1.5">
                                                        <Icon className="h-3 w-3 text-muted-foreground/60" />
                                                        <span>{item.label}</span>
                                                    </div>
                                                    <span className="text-muted-foreground">{item.val}%</span>
                                                </div>
                                                <div className="h-1.5 w-full bg-slate-100 dark:bg-black/40 rounded-full overflow-hidden border border-slate-200 dark:border-white/5">
                                                    <div
                                                        className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-500`}
                                                        style={{ width: `${item.val}%` }}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                    
                                    {/* View All Metrics Button */}
                                    <button className="w-full mt-2 pt-3 border-t border-slate-200 dark:border-border/40 text-xs text-prism-cyan hover:text-prism-cyan-text font-medium flex items-center justify-center gap-1 transition-colors">
                                        <span>+ 31 more metrics</span>
                                        <span className="text-[10px]">→</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* QC Strip - NEW */}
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
    );
};

export default ReportPreviewCard;
