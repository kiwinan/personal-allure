import React, { useEffect } from 'react';
import { useToast } from "@/hooks/use-toast";

interface TapPaymentFormProps {
    amount: number;
    currency: string;
    onSuccess: (response: any) => void;
    onError: (error: any) => void;
}

declare global {
    interface Window {
        goSell: any;
    }
}

const TapPaymentForm: React.FC<TapPaymentFormProps> = ({ amount, currency, onSuccess, onError }) => {
    const { toast } = useToast();

    useEffect(() => {
        const publicKey = import.meta.env.VITE_TAP_PUBLIC_KEY;

        if (!publicKey || publicKey.includes('placeholder')) {
            toast({
                title: "Configuration Error",
                description: "Tap Public Key is missing in .env file.",
                variant: "destructive"
            });
            return;
        }

        // Check if goSell is loaded
        if (!window.goSell) {
            console.error("Tap Payments SDK not loaded");
            return;
        }

        window.goSell.config({
            gateway: {
                publicKey: publicKey,
                language: 'en',
                contactInfo: true,
                email: "test@test.com",
                phone: {
                    country_code: "965",
                    number: "99999999"
                }
            },
            order: {
                amount: amount,
                currency: currency,
                items: [{
                    id: 1,
                    name: 'Analysis Report',
                    description: 'AI Analysis',
                    quantity: '1',
                    amount_per_unit: amount,
                    discount: {
                        type: 'P',
                        value: '0%'
                    },
                    total_amount: amount
                }],
                shipping: null,
                taxes: null
            },
            transaction: {
                mode: 'charge',
                charge: {
                    saveCard: false,
                    threeDSecure: true,
                    description: "Analysis Payment",
                    statement_descriptor: "IrisAthena",
                    reference: {
                        transaction: "txn_0001",
                        order: "ord_0001"
                    },
                    metadata: {},
                    receipt: {
                        email: true,
                        sms: true
                    },
                    redirect: "http://localhost:3000/callback",
                    post: null,
                }
            }
        });

        window.goSell.openLightBox();

    }, [amount, currency, onSuccess, onError, toast]);

    return (
        <div id="tap-payment-container">
            <p className="text-center text-sm text-muted-foreground">Initializing Secure Payment...</p>
        </div>
    );
};

export default TapPaymentForm;
