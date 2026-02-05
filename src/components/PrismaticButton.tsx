import React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PrismaticButtonProps extends React.ComponentProps<typeof Button> {
    prism?: boolean;
}

const PrismaticButton = React.forwardRef<HTMLButtonElement, PrismaticButtonProps>(
    ({ className, prism = true, children, ...props }, ref) => {
        return (
            <Button
                ref={ref}
                className={cn(
                    prism && "prism-edge bg-white text-slate-900 hover:bg-slate-100 shadow-sm dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200",
                    className
                )}
                {...props}
            >
                {children}
            </Button>
        );
    }
);
PrismaticButton.displayName = "PrismaticButton";

export default PrismaticButton;
