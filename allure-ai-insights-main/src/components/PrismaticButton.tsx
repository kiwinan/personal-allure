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
                    prism && "prism-edge bg-white text-foreground hover:bg-white/90 shadow-sm",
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
