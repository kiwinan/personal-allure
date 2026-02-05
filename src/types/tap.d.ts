
export { };

declare global {
    interface Window {
        CardSDK: TapCardSDK;
    }
}

export interface TapCardSDK {
    renderTapCard: (elementId: string | null, options: TapCardConfig) => { unmount: () => void };
    tokenize: () => void;
    saveCard: () => void;
    resetCardInputs: () => void;
    updateCardConfiguration: (config: TapCardConfig) => void;
    updateTheme: (theme: string) => void;
    loadSavedCard: (cardId: string) => void;
    Theme: {
        LIGHT: 'light';
        DARK: 'dark';
        DYNAMIC: 'dynamic';
    };
    Currencies: Record<string, string>;
    Direction: {
        LTR: 'ltr';
        RTL: 'rtl';
    };
    Edges: {
        CURVED: 'curved';
        FLAT: 'flat';
        ROUNDED: 'rounded';
    };
    Locale: {
        EN: 'en';
        AR: 'ar';
    };
}

export interface TapCardConfig {
    publicKey: string;
    integration?: string;
    merchant?: {
        id?: string;
    };
    transaction?: {
        currency: string;
        amount?: number;
        sortedCurrency?: any;
    };
    customer?: {
        id?: string;
        name?: Array<{
            lang: string;
            first: string;
            last: string;
            middle?: string;
        }>;
        nameOnCard?: string;
        editable?: boolean;
        contact?: {
            email: string;
            phone: {
                countryCode: string;
                number: string;
            };
        };
    };
    acceptance?: {
        supportedCards?: string;
        supportedBrands?: string[];
    };
    fields?: {
        cardHolder?: boolean;
        cvv?: boolean;
        savedCardCVV?: boolean;
    };
    addons?: {
        loader?: boolean;
        saveCard?: boolean;
        displayPaymentBrands?: boolean;
        actionButton?: {
            display: boolean;
        };
    };
    interface?: {
        locale?: string;
        theme?: string;
        edges?: string;
        direction?: string;
    };
    onSuccess?: (response: TapPaymentResponse) => void;
    onError?: (error: TapPaymentError) => void;
    onBinIdentification?: (data: any) => void;
    onFocus?: () => void;
    onCompleteTyping?: () => void;
    onDetectBrand?: (brand: string) => void;
    onValidInput?: (isValid: boolean) => void;
    onInvalidInput?: (isValid: boolean) => void;
    onReady?: () => void;
}

export interface TapPaymentResponse {
    token: string;
    id?: string;
    card?: {
        brand: string;
        last_four: string;
        first_six?: string;
    };
    chargeId?: string;
    transactionId?: string;
    amount?: number;
    currency?: string;
    status?: string;
    url?: string;
}

export interface TapPaymentError {
    message?: string;
    code?: string;
    errors?: Array<{ code: string; description: string }>;
}
