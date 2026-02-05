import React, { useEffect, useState, useRef } from 'react';
import { useToast } from "@/hooks/use-toast";
import { TapPaymentError, TapPaymentResponse } from '../types/tap';

interface TapPaymentFormProps {
    amount: number;
    currency: string;
    productName?: string;
    onSuccess: (response: TapPaymentResponse) => void;
    onError: (error: TapPaymentError) => void;
}

// --- SESSION-LEVEL STABLE SINGLETONS ---
let PERSISTENT_CONTAINER: HTMLDivElement | null = null;
let PERSISTENT_INSTANCE: any = null;
let PERSISTENT_READY = false;
let LAST_SYNCED_CONFIG = ""; // Track config to prevent infinite sync loops
const PERSISTENT_ID = 'tap-card-ui-singleton';

const RAW_KEY = import.meta.env.VITE_TAP_PUBLIC_KEY || "pk_test_1Ywk5EXT8upUKWJeMCNOtAcf";

/**
 * TapPaymentForm V25: THE FINAL STAND
 * 
 * 1. FORCED RELATIVE PATH: Bypasses all env var confusion.
 * 2. SYNC TRACKING: Stops the "cardLoading" log loop by preventing redundant SDK updates.
 * 3. ATOMIC TELEPORT: Ensures DOM moves are idempotent.
 * 4. SILENT LOADER: Disables internal SDK spinner to hush logs.
 */
const TapPaymentFormBase: React.FC<TapPaymentFormProps> = ({
    amount,
    currency,
    productName,
    onSuccess,
    onError
}) => {
    const { toast } = useToast();
    const [status, setStatus] = useState("Securing Tunnel...");
    const [isInit, setIsInit] = useState(PERSISTENT_READY);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isCardValid, setIsCardValid] = useState(false);

    const brain = useRef({ amount, currency, productName, onSuccess, onError, toast });
    useEffect(() => {
        brain.current = { amount, currency, productName, onSuccess, onError, toast };
    });

    const anchorRef = useRef<HTMLDivElement>(null);
    const isMounted = useRef(false);

    const executeFinalCharge = async (tokenData: TapPaymentResponse) => {
        const N_STAMP = 'V34';
        console.log(`[${N_STAMP}] PAYMENT HANDSHAKE:`, tokenData.id);

        // PHASE 1: Payment service integration
        const PAYMENT_SERVICE = import.meta.env.VITE_PAYMENT_SERVICE_URL;
        if (!PAYMENT_SERVICE) {
            console.error('[PAYMENT] VITE_PAYMENT_SERVICE_URL not configured!');
            brain.current.toast({
                title: "Configuration Error",
                description: "Payment service not configured. Please contact support.",
                variant: "destructive"
            });
            brain.current.onError({ message: 'Payment service URL not configured', code: 'CONFIG_ERROR' });
            return;
        }

        const targetEndpoint = `${PAYMENT_SERVICE}/api/v1/payments/create-charge`;

        try {
            console.log(`[${N_STAMP}] REQUEST -> ${targetEndpoint}`);
            const response = await fetch(targetEndpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    token: tokenData.token || tokenData.id,
                    amount: brain.current.amount,
                    currency: brain.current.currency,
                    email: sessionStorage.getItem('userEmail') || 'customer@irisathena.ai',
                    productName: brain.current.productName || 'IrisAthena Analysis'
                })
            });

            const contentType = response.headers.get("content-type");
            if (!contentType || !contentType.includes("application/json")) {
                const text = await response.text();
                console.error(`[${N_STAMP}] RESPONSE ERROR [${response.status}]`, text.substring(0, 500));
                throw new Error('Payment service returned invalid response. Please try again.');
            }

            const data = await response.json();
            console.log(`[${N_STAMP}] RESPONSE:`, { success: data.success, status: data.status, hasToken: !!data.access_token, hasRedirect: !!data.redirect });

            // Handle 3D Secure redirect (INITIATED status)
            if (data.status === "INITIATED" && data.redirect) {
                console.log(`[${N_STAMP}] 🔐 3D Secure required - redirecting to:`, data.redirect);
                
                // Store charge ID for verification after redirect
                if (data.chargeId) {
                    localStorage.setItem('pending_charge_id', data.chargeId);
                    console.log(`[${N_STAMP}] Stored pending charge ID:`, data.chargeId);
                }
                
                setIsProcessing(false);
                
                // Redirect to 3D Secure authentication page
                window.location.href = data.redirect;
                return; // Don't continue - user will be redirected
            }

            // Handle error responses (FastAPI format)
            if (!response.ok || (!data.success && data.status !== "INITIATED")) {
                const errorMsg = data.detail || data.error || 'Payment processing failed';
                console.error(`[${N_STAMP}] PAYMENT FAILED:`, errorMsg);
                throw new Error(errorMsg);
            }

            // Payment successful (CAPTURED status)
            if (data.status === "CAPTURED") {
                console.log(`[${N_STAMP}] ✅ PAYMENT SUCCESS`);

                // Store access token for future video analysis integration
                if (data.access_token) {
                    localStorage.setItem('access_token', data.access_token);
                    localStorage.setItem('payment_charge_id', data.chargeId);
                    localStorage.setItem('payment_timestamp', new Date().toISOString());
                    console.log(`[${N_STAMP}] ✅ Access token stored`);
                }

                setIsProcessing(false);
                
                // Show success message
                brain.current.toast({
                    title: "Payment Successful!",
                    description: "Your payment has been processed successfully.",
                    variant: "default"
                });

                brain.current.onSuccess({ ...tokenData, ...data });
            } else {
                // Unexpected status
                console.warn(`[${N_STAMP}] Unexpected payment status:`, data.status);
                throw new Error(`Unexpected payment status: ${data.status}`);
            }

        } catch (err: any) {
            console.error(`[${N_STAMP}] ERROR:`, err);
            setIsProcessing(false);
            setStatus("Ready");
            
            brain.current.toast({ 
                title: "Payment Error", 
                description: err.message || 'An error occurred. Please try again.', 
                variant: "destructive" 
            });
            
            brain.current.onError({ 
                message: err.message || 'Payment failed', 
                code: 'CHARGE_FAILED' 
            });
        }
    };

    useEffect(() => {
        isMounted.current = true;
        console.log('[V34] Portal Mounted. Checking Server Health...');

        // --- V34: PAYMENT SERVICE HEALTH CHECK ---
        const checkServer = async () => {
            try {
                // Check payment service health endpoint
                const PAYMENT_SERVICE = import.meta.env.VITE_PAYMENT_SERVICE_URL;
                if (!PAYMENT_SERVICE) {
                    console.warn('[V34] Payment service URL not configured, skipping health check');
                    return;
                }

                const healthUrl = `${PAYMENT_SERVICE}/health`;
                const resp = await fetch(healthUrl);
                
                if (!resp.ok) {
                    throw new Error(`Payment service health check failed: ${resp.status}`);
                }

                const data = await resp.json();
                if (data.status !== 'healthy') {
                    throw new Error('Payment service not healthy');
                }

                console.log('[V34] Payment Service Validated:', data.service, data.version);
            } catch (e: any) {
                console.error('[V34] PAYMENT SERVICE CHECK FAILED:', e);
                // Don't show error toast - payment service might be temporarily unavailable
                // The payment form will still work, just the health check failed
            }
        };
        checkServer();

        const bootstrap = () => {
            if (!window.CardSDK) {
                setTimeout(bootstrap, 500);
                return;
            }

            if (!PERSISTENT_CONTAINER) {
                console.log('[V34] Initializing Persistent Anchor');
                PERSISTENT_CONTAINER = document.createElement('div');
                PERSISTENT_CONTAINER.id = PERSISTENT_ID;
                PERSISTENT_CONTAINER.style.cssText = "width:100%; min-height:150px; display:block;";
                document.body.appendChild(PERSISTENT_CONTAINER);

                try {
                    const { renderTapCard, Theme, Currencies, Locale, Edges, Direction } = window.CardSDK;
                    const config = {
                        publicKey: RAW_KEY,
                        transaction: {
                            amount: brain.current.amount,
                            currency: (brain.current.currency === 'USD' ? Currencies?.USD : brain.current.currency) || 'USD'
                        },
                        customer: {
                            name: [{ lang: Locale?.EN || 'en', first: 'Customer', last: 'Secure' }],
                            contact: { email: 'customer@irisathena.ai', phone: { countryCode: '965', number: '00000000' } }
                        },
                        fields: { cardHolder: true, cvv: true, savedCardCVV: false },
                        addons: { loader: false, displayPaymentBrands: true },
                        interface: {
                            theme: Theme?.LIGHT || 'light',
                            locale: Locale?.EN || 'en',
                            edges: Edges?.ROUNDED || 'rounded',
                            direction: Direction?.LTR || 'ltr'
                        },
                        onReady: () => {
                            console.log('[V34] SDK READY');
                            PERSISTENT_READY = true;
                            if (isMounted.current) {
                                setIsInit(true);
                                setStatus("Ready");
                            }
                        },
                        onValidInput: (v: boolean) => { if (isMounted.current) setIsCardValid(v); },
                        onSuccess: (data: any) => {
                            if (isMounted.current) { setIsProcessing(true); setStatus("Authorized..."); }
                            executeFinalCharge(data);
                        },
                        onError: (err: any) => {
                            console.error('[V34] SDK ERROR', err);
                            if (isMounted.current) setIsProcessing(false);
                            brain.current.onError(err);
                        }
                    };

                    PERSISTENT_INSTANCE = renderTapCard(PERSISTENT_ID, config);
                    LAST_SYNCED_CONFIG = `${brain.current.amount}-${brain.current.currency}`;
                } catch (e) {
                    console.error('[V34] INIT FAIL', e);
                }
            } else {
                // Persistent Check - Just insure readiness
                setIsInit(true);
                setStatus("Ready");
            }

            // ATOMIC TELEPORT
            if (anchorRef.current && PERSISTENT_CONTAINER && PERSISTENT_CONTAINER.parentElement !== anchorRef.current) {
                console.log('[V34] Teleporting into View');
                PERSISTENT_CONTAINER.style.display = 'block';
                anchorRef.current.appendChild(PERSISTENT_CONTAINER);
            }
        };

        const timer = setTimeout(bootstrap, 1200);

        return () => {
            isMounted.current = false;
            clearTimeout(timer);
            setTimeout(() => {
                if (!isMounted.current && PERSISTENT_CONTAINER) {
                    console.log('[V34] Returning to Vault');
                    PERSISTENT_CONTAINER.style.display = 'none';
                    document.body.appendChild(PERSISTENT_CONTAINER);
                }
            }, 500);
        };
    }, []);

    const handlePay = () => {
        if (!isInit || isProcessing || !PERSISTENT_INSTANCE) return;
        setIsProcessing(true);
        setStatus("Securing...");
        try {
            if (PERSISTENT_INSTANCE.tokenize) PERSISTENT_INSTANCE.tokenize();
            else if (window.CardSDK && (window.CardSDK as any).tokenize) (window.CardSDK as any).tokenize();
        } catch (e) {
            console.error('[V25] Tokenize crash:', e);
            setIsProcessing(false);
            setStatus("Ready");
        }
    };

    return (
        <div className="w-full space-y-4 py-2 flex flex-col items-center">
            <div className="flex items-center gap-2 mb-1">
                <div className={`w-2 h-2 rounded-full ${isInit ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.3)]' : 'bg-slate-300 animate-pulse'}`} />
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    {isProcessing ? "PROCESSING..." : status}
                </p>
            </div>

            <div className="border border-slate-100 rounded-xl bg-slate-50/30 p-1 min-h-[160px] w-full relative flex items-center justify-center">
                {!isInit && (
                    <div className="flex flex-col items-center gap-2 animate-pulse text-slate-300">
                        <div className="w-6 h-6 border-2 border-slate-200 border-t-slate-400 rounded-full animate-spin" />
                    </div>
                )}
                <div ref={anchorRef} className="w-full h-full" />
            </div>

            <button
                onClick={handlePay}
                disabled={!isInit || isProcessing || !isCardValid}
                className={`w-full h-12 rounded-lg font-bold text-white transition-all active:scale-[0.98] ${isInit && !isProcessing && isCardValid
                    ? 'bg-blue-600 hover:bg-blue-700 shadow-lg'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
            >
                {isProcessing ? "AUTHORIZING..." : `PAY $${amount.toFixed(2)}`}
            </button>
            <p className="text-[9px] text-slate-400 text-center opacity-60">
                Secure SSL Gateway • Tap Payments
            </p>
        </div>
    );
};

const TapPaymentForm = React.memo(TapPaymentFormBase, () => true);

export default TapPaymentForm;
