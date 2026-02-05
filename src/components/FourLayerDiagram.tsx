import React from "react";
import { cn } from "@/lib/utils";

const FourLayerDiagram = () => {
    const steps = [
        {
            title: "Capture",
            description: "Photo / Live Video",
            icon: (
                <svg className="w-6 h-6 text-prism-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
        },
        {
            title: "Measurement",
            description: "Landmarks + Metrics",
            icon: (
                <svg className="w-6 h-6 text-prism-violet" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
            ),
        },
        {
            title: "Clinical Reasoning",
            description: "Structured Findings",
            icon: (
                <svg className="w-6 h-6 text-prism-magenta" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            ),
        },
        {
            title: "Wisdom",
            description: "Consultation Ready",
            icon: (
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            ),
        },
    ];

    return (
        <div className="w-full py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                {/* Connecting Threads (Desktop only) */}
                <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 -translate-y-1/2 z-0">
                    <div className="w-full h-full bg-gradient-to-r from-prism-cyan via-prism-violet to-prism-magenta opacity-20" />
                </div>

                {steps.map((step, index) => (
                    <div key={index} className="relative z-10 flex flex-col items-center text-center group">
                        <div className={cn(
                            "w-16 h-16 rounded-2xl bg-gradient-to-br from-white to-slate-50 border border-border shadow-sm flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(56,189,248,0.3)]",
                            "prism-edge backdrop-blur-sm"
                        )}>
                            {step.icon}
                        </div>
                        <h3 className="font-semibold text-sm text-foreground mb-1">{step.title}</h3>
                        <p className="text-xs text-muted-foreground">{step.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FourLayerDiagram;
