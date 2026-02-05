import React from "react";
import { cn } from "@/lib/utils";
import ReliabilityChip from "./ReliabilityChip";

const ReportPreviewCard = () => {
    return (
        <div className="relative w-full max-w-4xl mx-auto rounded-xl overflow-hidden shadow-2xl border border-white/20 bg-white/60 backdrop-blur-md">
            {/* Header Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border/50 bg-white/50">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-400/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                        <div className="w-3 h-3 rounded-full bg-green-400/80" />
                    </div>
                    <div className="h-4 w-px bg-border" />
                    <span className="text-sm font-medium text-muted-foreground">Analysis Report #2948</span>
                </div>
                <ReliabilityChip tier="A" label="Consultation-grade" />
            </div>

            {/* Content Mockup */}
            <div className="grid grid-cols-12 gap-0">
                {/* Sidebar */}
                <div className="col-span-3 bg-secondary/30 border-r border-border/50 p-4 space-y-4 hidden md:block">
                    <div className="h-2 w-24 bg-muted rounded animate-pulse" />
                    <div className="space-y-2 pt-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="h-8 w-full rounded-md bg-white/50 border border-transparent hover:border-prism-cyan/30 transition-colors" />
                        ))}
                    </div>
                </div>

                {/* Main Content */}
                <div className="col-span-12 md:col-span-9 p-8 bg-white/40">
                    <div className="flex items-center justify-between mb-8">
                        <div className="space-y-2">
                            <div className="h-6 w-48 bg-foreground/10 rounded" />
                            <div className="h-4 w-32 bg-foreground/5 rounded" />
                        </div>
                        <div className="h-10 w-10 rounded-full bg-prism-cyan/10 flex items-center justify-center text-prism-cyan-text">
                            <span className="font-bold">98</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="aspect-[4/3] rounded-lg bg-muted relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-prism-cyan/5 to-prism-violet/5" />
                            {/* Face Landmarks Mockup */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-40 border border-prism-cyan/30 rounded-full opacity-50" />
                            <div className="absolute top-[40%] left-[35%] w-2 h-2 bg-prism-cyan rounded-full shadow-[0_0_10px_rgba(59,220,255,0.5)]" />
                            <div className="absolute top-[40%] right-[35%] w-2 h-2 bg-prism-cyan rounded-full shadow-[0_0_10px_rgba(59,220,255,0.5)]" />
                            <div className="absolute bottom-[30%] left-1/2 -translate-x-1/2 w-12 h-1 bg-prism-magenta/50 rounded-full" />
                        </div>

                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="p-4 rounded-lg bg-white/60 border border-white/40 shadow-sm">
                                    <div className="flex justify-between mb-2">
                                        <div className="h-4 w-24 bg-foreground/10 rounded" />
                                        <div className="h-4 w-8 bg-prism-violet/20 rounded" />
                                    </div>
                                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-prism-cyan to-prism-violet w-[70%]" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReportPreviewCard;
