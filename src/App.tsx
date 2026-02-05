import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

// IMMEDIATE LOAD (critical path only)
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// LAZY LOAD (all other pages - loaded on-demand)
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const MedicalDisclaimer = lazy(() => import("./pages/MedicalDisclaimer"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const Pricing = lazy(() => import("./pages/Pricing"));
const SmileDesignAI = lazy(() => import("./pages/SmileDesignAI"));
const FacialDentalMidline = lazy(() => import("./pages/FacialDentalMidline"));
const ClinicalFacialAnalysis = lazy(() => import("./pages/ClinicalFacialAnalysis"));
const API = lazy(() => import("./pages/API"));
const IndexAr = lazy(() => import("./pages/ar/IndexAr"));
const PricingAr = lazy(() => import("./pages/ar/PricingAr"));
const US = lazy(() => import("./pages/geo/US"));
const Canada = lazy(() => import("./pages/geo/Canada"));

// Loading fallback component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
  </div>
);

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme" attribute="class" enableSystem>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/medical-disclaimer" element={<MedicalDisclaimer />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/pricing" element={<Pricing />} />
            {/* Hub Pages - SEO Critical */}
            <Route path="/smile-design-ai" element={<SmileDesignAI />} />
            <Route path="/facial-dental-midline" element={<FacialDentalMidline />} />
            <Route path="/clinical-facial-analysis" element={<ClinicalFacialAnalysis />} />
            <Route path="/api" element={<API />} />
            {/* Arabic Language Routes */}
            <Route path="/ar" element={<IndexAr />} />
            <Route path="/ar/" element={<IndexAr />} />
            <Route path="/ar/pricing" element={<PricingAr />} />
            {/* Geo-Targeted Routes */}
            <Route path="/us" element={<US />} />
            <Route path="/us/" element={<US />} />
            <Route path="/ca" element={<Canada />} />
            <Route path="/ca/" element={<Canada />} />
            <Route path="/ae" element={<IndexAr />} />
            <Route path="/ae/" element={<IndexAr />} />
            <Route path="/sa" element={<IndexAr />} />
            <Route path="/sa/" element={<IndexAr />} />
            <Route path="/jo" element={<IndexAr />} />
            <Route path="/jo/" element={<IndexAr />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
