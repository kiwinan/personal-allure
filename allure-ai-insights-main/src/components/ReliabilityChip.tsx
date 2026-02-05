import React from "react";
import { cn } from "@/lib/utils";

interface ReliabilityChipProps {
    tier: "A" | "B" | "C";
    label: string;
    className?: string;
}

const ReliabilityChip = ({ tier, label, className }: ReliabilityChipProps) => {
    return (
        <div
            className={cn(
                "inline-flex items-center gap-2 rounded-full bg-secondary/50 px-3 py-1 text-xs font-medium text-secondary-foreground backdrop-blur-sm",
                tier === "A" && "prism-edge bg-white/80",
                className
            )}
        >
            <span
                className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold",
                    tier === "A"
                        ? "bg-gradient-to-br from-prism-cyan to-prism-violet text-white"
                        : "bg-muted text-muted-foreground"
                )}
            >
                {tier}
            </span>
            <span>{label}</span>
        </div>
    );
};

export default ReliabilityChip;
