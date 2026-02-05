import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AnalysisFeatures from "@/components/AnalysisFeatures";
import Product from "@/components/Product";
import Features from "@/components/Features";
import UseCases from "@/components/UseCases";
import Investors from "@/components/Investors";
import FAQ from "@/components/FAQ";
import QAOptimized from "@/components/QAOptimized";
import Contact from "@/components/Contact";
import WaitlistForm from "@/components/WaitlistForm";
import Footer from "@/components/Footer";
import { SEO } from "@/components/SEO";
import SkipLink from "@/components/SkipLink";
import Breadcrumbs from "@/components/Breadcrumbs";

import GovernanceSection from "@/components/GovernanceSection";

const Index = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { toast } = useToast();

  // 🎯 AUTO-POLLING PAYMENT VERIFICATION (Genius Solution)
  // Handles payment verification even when Tap doesn't redirect back on decline
  useEffect(() => {
    const paymentParam = searchParams.get("payment");
    const pendingChargeId = localStorage.getItem("pending_charge_id");
    // Tap may return the charge id in query params on a DIFFERENT origin than where payment started
    // (e.g. irisathena.co → allureai-mxla.onrender.com), so localStorage may be empty.
    const tapIdFromQuery =
      searchParams.get("tap_id") ||
      searchParams.get("tapId") ||
      searchParams.get("charge_id") ||
      searchParams.get("chargeId") ||
      searchParams.get("id");

    // If Tap returned a charge id in the URL and we don't have one locally, persist it now.
    if (!pendingChargeId && tapIdFromQuery) {
      localStorage.setItem("pending_charge_id", tapIdFromQuery);
      console.log("[Payment] ✅ Restored pending_charge_id from URL:", tapIdFromQuery);
    }
    
    // Only proceed if we have a pending payment
    if (!paymentParam && !pendingChargeId && !tapIdFromQuery) {
      return;
    }

    console.log("[Payment] 🔄 Starting payment verification system");
    
    let pollCount = 0;
    const MAX_POLLS = 30; // 30 polls × 2 seconds = 60 seconds max
    let pollInterval: ReturnType<typeof setInterval> | null = null;
    let hasShownInitialToast = false;
    
    const verifyPayment = async () => {
      const chargeId = localStorage.getItem("pending_charge_id") || tapIdFromQuery;
      
      if (!chargeId) {
        console.warn("[Payment] No charge ID found, stopping verification");
        if (pollInterval) clearInterval(pollInterval);
        if (paymentParam) setSearchParams({});
        return;
      }
      
      pollCount++;
      console.log(`[Payment] 📡 Poll ${pollCount}/${MAX_POLLS} - Checking status for: ${chargeId}`);
      
      try {
        const paymentServiceUrl = import.meta.env.VITE_PAYMENT_SERVICE_URL || 'https://payment-service-6pxg.onrender.com';
        const verifyUrl = `${paymentServiceUrl}/api/v1/payments/verify?tap_id=${encodeURIComponent(chargeId)}`;
        
        const response = await fetch(verifyUrl);
        
        if (!response.ok) {
          const errorText = await response.text();
          console.error(`[Payment] ❌ API error ${response.status}:`, errorText);
          
          // Stop on max polls
          if (pollCount >= MAX_POLLS) {
            if (pollInterval) clearInterval(pollInterval);
            localStorage.removeItem("pending_charge_id");
            toast({
              title: "Verification Timeout",
              description: "Could not verify payment status. Please contact support with your payment receipt.",
              variant: "destructive",
              duration: 7000
            });
            setSearchParams({});
          }
          return;
        }
        
        const data = await response.json();
        console.log(`[Payment] 📊 Status: "${data.status}"`);

        // Show initial "verifying" toast only once
        if (!hasShownInitialToast && (data.status === "pending" || data.status === "INITIATED")) {
          hasShownInitialToast = true;
          toast({
            title: "Verifying Payment...",
            description: "Please wait while we confirm your payment with the bank.",
            variant: "default",
            duration: 3000
          });
        }

        if (data.status === "completed" && data.access_token) {
          // ✅ SUCCESS - Payment completed
          console.log("[Payment] ✅ Payment confirmed! Storing access token");
          
          if (pollInterval) clearInterval(pollInterval);
          localStorage.removeItem("pending_charge_id");
          localStorage.setItem('access_token', data.access_token);
          localStorage.setItem('payment_charge_id', chargeId);
          localStorage.setItem('payment_timestamp', new Date().toISOString());
          // Hint the UI to reopen video analysis after returning to the landing page.
          localStorage.setItem('open_video_analysis', '1');
          // Same-tab signal (storage events do NOT fire in the same tab).
          try {
            window.dispatchEvent(new Event('irisathena:open_video_analysis'));
          } catch {
            // ignore
          }
          
          toast({
            title: "Payment Successful! ✅",
            description: "Your payment has been processed. You can now analyze your video.",
            variant: "default",
            duration: 5000
          });

          setSearchParams({});
          
        } else if (data.status === "pending" || data.status === "INITIATED") {
          // ⏳ PENDING - Continue polling
          console.log("[Payment] ⏳ Payment still processing, will check again in 2 seconds");
          
          // Stop at max polls
          if (pollCount >= MAX_POLLS) {
            console.log("[Payment] ⏱️ Max polls reached, stopping");
            if (pollInterval) clearInterval(pollInterval);
            localStorage.removeItem("pending_charge_id");
            toast({
              title: "Payment Still Processing",
              description: "Your payment is taking longer than expected. You'll receive an email confirmation when complete.",
              variant: "default",
              duration: 7000
            });
            setSearchParams({});
          }
          
        } else {
          // ❌ FAILED/DECLINED - Stop polling
          console.log("[Payment] ❌ Payment failed/declined");
          
          if (pollInterval) clearInterval(pollInterval);
          localStorage.removeItem("pending_charge_id");
          
          const errorMessage = data.message || data.error || "Your payment was declined by the bank. Please try a different card or contact your bank.";
          
          toast({
            title: "Payment Declined",
            description: errorMessage,
            variant: "destructive",
            duration: 7000
          });
          
          setSearchParams({});
        }
        
      } catch (error) {
        console.error("[Payment] 💥 Network/Parse error:", error);
        
        // Stop at max polls
        if (pollCount >= MAX_POLLS) {
          console.log("[Payment] ⏱️ Max polls reached after error, stopping");
          if (pollInterval) clearInterval(pollInterval);
          localStorage.removeItem("pending_charge_id");
          toast({
            title: "Verification Error",
            description: "Could not verify payment status. Please contact support if your card was charged.",
            variant: "destructive",
            duration: 7000
          });
          setSearchParams({});
        }
        // Otherwise keep polling (network might recover)
      }
    };
    
    // Start immediate verification
    console.log("[Payment] 🚀 Starting immediate verification check");
    verifyPayment();
    
    // Then poll every 2 seconds
    pollInterval = setInterval(() => {
      verifyPayment();
    }, 2000);
    
    // Cleanup function
    return () => {
      console.log("[Payment] 🧹 Cleaning up polling interval");
      if (pollInterval) {
        clearInterval(pollInterval);
      }
    };
  }, [searchParams, setSearchParams, toast]);

  return (
    <div className="min-h-screen">
      <SkipLink />
      <SEO />
      <Navigation />
      <Breadcrumbs />
      <main>
        <Hero />
        <div className="prismatic-thread" />
        <AnalysisFeatures />
        <div className="prismatic-thread" />
        <Product />
        <Features />
        <UseCases />
        {/* <Investors /> */}
        <div className="prismatic-thread" />
        <GovernanceSection />
        <FAQ />
        <QAOptimized />
        <div className="prismatic-thread" />
        <Contact />
        <WaitlistForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
