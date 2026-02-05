import { useState, useEffect } from "react";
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
}

const CheckoutDialog = ({ open, onOpenChange, price, productName }: CheckoutDialogProps) => {
    const [isSuccess, setIsSuccess] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        if (open) {
            setIsSuccess(false);
        }
    }, [open]);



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
                    <div className="flex flex-col items-center justify-center py-8 space-y-4 animate-in fade-in zoom-in duration-300">
                        <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
                            <Check className="h-8 w-8 text-green-600" />
                        </div>
                        <div className="text-center">
                            <h3 className="text-xl font-semibold text-green-700">Payment Confirmed!</h3>
                            <p className="text-muted-foreground mt-1">Redirecting you to your analysis...</p>
                        </div>
                    </div>
                ) : (
                    <div className="py-4 space-y-4">
                        <div className="space-y-4 mb-6 border-b pb-6">
                            <h4 className="font-medium text-sm text-muted-foreground">Create Account (Optional)</h4>
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="email">
                                    Email
                                </label>
                                <input
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    id="email"
                                    placeholder="name@example.com"
                                    type="email"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="password">
                                    Password
                                </label>
                                <input
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    id="password"
                                    type="password"
                                    placeholder="Create a password"
                                />
                            </div>
                        </div>

                        <TapPaymentForm
                            amount={parseFloat(price.replace('$', ''))}
                            currency="USD"
                            onSuccess={(response) => {
                                setIsSuccess(true);
                                toast({
                                    title: "Payment Successful",
                                    description: `Transaction ID: ${response.id}`,
                                });
                                
                                // ✅ FIX: Set flag for video restoration after redirect
                                localStorage.setItem('open_video_analysis', '1');
                                
                                // ✅ FIX: Trigger video restore event (no page reload needed)
                                window.dispatchEvent(new Event('payment-success-restore'));
                                
                                setTimeout(() => onOpenChange(false), 2500);
                            }}
                            onError={(error) => {
                                toast({
                                    title: "Payment Failed",
                                    description: "Please try again.",
                                    variant: "destructive"
                                });
                            }}
                        />
                    </div >
                )}
            </DialogContent >
        </Dialog >
    );
};

export default CheckoutDialog;
