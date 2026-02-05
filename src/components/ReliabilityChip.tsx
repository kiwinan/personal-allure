import { ShieldCheck } from "lucide-react";

export const ReliabilityChip = () => {
    return (
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-xs font-medium text-primary mb-6 animate-fade-in-up">
            <ShieldCheck className="w-3.5 h-3.5 animate-pulse text-emerald-500" />
            <span>A — Consultation-grade • Reliability Gated</span>
        </div>
    );
};

export default ReliabilityChip;
