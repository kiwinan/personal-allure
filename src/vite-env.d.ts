/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_TAP_PUBLIC_KEY: string
    readonly VITE_BACKEND_URL: string
    readonly VITE_PAYMENT_SERVICE_URL: string
    readonly VITE_GATEWAY_URL: string  // Gateway for WebSocket + Reports
    readonly DEV: boolean
    readonly PROD: boolean
    readonly MODE: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}
