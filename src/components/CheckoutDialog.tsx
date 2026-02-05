import { useState, useEffect, useCallback } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import TapPaymentForm from "./TapPaymentForm";

interface CheckoutDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    price: string;
    productName: string;
    onPaymentComplete?: () => void;
}

const CheckoutDialog = ({ open, onOpenChange, price, productName, onPaymentComplete }: CheckoutDialogProps) => {
    const [isSuccess, setIsSuccess] = useState(false);
    const [userEmail, setUserEmail] = useState("");
    const { toast } = useToast();

    // Email validation regex (RFC 5322 simplified)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    useEffect(() => {
        if (open) {
            setIsSuccess(false);
            setUserEmail("");
        }
    }, [open]);

    const handleSuccess = useCallback(() => {
        setIsSuccess(true);
        if (onPaymentComplete) {
            try {
                onPaymentComplete();
            } catch (error) {
                console.error('Payment completion callback error:', error);
                toast({
                    title: "Error",
                    description: "Payment succeeded but there was an error processing it.",
                    variant: "destructive"
                });
            }
        }
    }, [onPaymentComplete, toast]);

    const handleError = useCallback((error: any) => {
        const errorMessage = error?.message || "Please try again.";
        toast({
            title: "Payment Failed",
            description: errorMessage,
            variant: "destructive"
        });
    }, [toast]);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Secure Checkout</DialogTitle>
                    <DialogDescription>
                        Complete your purchase for {productName}
                    </DialogDescription>
                </DialogHeader>

                {isSuccess ? (
                    <div className="flex flex-col items-center justify-center py-6 space-y-4 animate-in fade-in zoom-in duration-300">
                        <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-2">
                            <Check className="h-8 w-8 text-green-600" />
                        </div>
                        <div className="text-center w-full">
                            <h3 className="text-xl font-semibold text-green-700 mb-2">Payment Complete!</h3>
                            <p className="text-muted-foreground text-sm mb-6">
                                Please register your email to secure your confidential report.
                            </p>

                            {/* Post-Payment Registration Form */}
                            <div className="text-left space-y-4 w-full px-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium" htmlFor="final-email">
                                        Email Address
                                    </label>
                                    <input
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-primary"
                                        id="final-email"
                                        placeholder="name@example.com"
                                        type="email"
                                        value={userEmail}
                                        onChange={(e) => setUserEmail(e.target.value)}
                                    />
                                </div>
                                <Button
                                    className="w-full"
                                    disabled={!userEmail || !emailRegex.test(userEmail)}
                                    onClick={() => {
                                        // Store email in sessionStorage (cleared when browser closes)
                                        // For production, this should be sent to a secure backend
                                        sessionStorage.setItem('userEmail', userEmail);
                                        toast({
                                            title: "Account Created",
                                            description: `Report will be sent to ${userEmail}`,
                                        });
                                        setTimeout(() => onOpenChange(false), 1500);
                                    }}
                                >
                                    Access My Report
                                </Button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="py-4 space-y-4">
                        {/* Summary of what they are buying */}
                        <div className="bg-muted/50 p-4 rounded-lg mb-4">
                            <h4 className="font-semibold text-sm mb-1">{productName}</h4>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-muted-foreground">Clinical Precision Tier</span>
                                <span className="font-bold text-primary">{price}</span>
                            </div>
                        </div>

                        {open && (
                            <TapPaymentForm
                                amount={parseFloat(price.replace(/[^0-9.]/g, '')) || 20.00}
                                currency="USD"
                                productName={productName}
                                onSuccess={handleSuccess}
                                onError={handleError}
                            />
                        )}

                        {/* Development-only simulation button */}
                        {import.meta.env.DEV && (
                            <>
                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <span className="w-full border-t" />
                                    </div>
                                    <div className="relative flex justify-center text-xs uppercase">
                                        <span className="bg-background px-2 text-muted-foreground">
                                            Or
                                        </span>
                                    </div>
                                </div>
                                <Button
                                    variant="outline"
                                    className="w-full border-dashed"
                                    onClick={() => {
                                        toast({
                                            title: "Simulation Mode",
                                            description: "Simulating successful payment...",
                                        });
                                        setTimeout(handleSuccess, 1000);
                                    }}
                                >
                                    Simulate Payment (Dev/Demo)
                                </Button>
                            </>
                        )}

                        <p className="text-center text-xs text-muted-foreground mt-4">
                            Secure payment powered by Tap Payments
                        </p>
                    </div >
                )}
            </DialogContent >
        </Dialog >
    );
};

export default CheckoutDialog;
