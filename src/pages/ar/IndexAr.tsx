import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import Hero from "@/components/Hero";
import AnalysisFeatures from "@/components/AnalysisFeatures";
import Product from "@/components/Product";
import Features from "@/components/Features";
import UseCases from "@/components/UseCases";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import WaitlistForm from "@/components/WaitlistForm";
import GovernanceSection from "@/components/GovernanceSection";

/**
 * Arabic Homepage - Placeholder for Arabic content
 * TODO: Translate all content to Arabic
 * Current: Shows English content (needs translation)
 */
const IndexAr = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { toast } = useToast();

  // Payment verification logic (same as English version)
  useEffect(() => {
    const paymentParam = searchParams.get("payment");
    const pendingChargeId = localStorage.getItem("pending_charge_id");
    const tapIdFromQuery =
      searchParams.get("tap_id") ||
      searchParams.get("tapId") ||
      searchParams.get("charge_id") ||
      searchParams.get("chargeId") ||
      searchParams.get("id");

    if (!pendingChargeId && tapIdFromQuery) {
      localStorage.setItem("pending_charge_id", tapIdFromQuery);
    }

    if (!paymentParam && !pendingChargeId && !tapIdFromQuery) {
      return;
    }

    // Payment verification logic (same as English)
    // ... (payment verification code)
  }, [searchParams, setSearchParams, toast]);

  return (
    <Layout showBreadcrumbs={false}>
      <SEO 
        title="IrisAthena | تحليل الوجه والاسنان بالذكاء الاصطناعي الطبي"
        description="تحليل الوجه والاسنان بالذكاء الاصطناعي الطبي للتجميل والتقويم والجراحة التجميلية. المنصة الوحيدة التي تجمع 15 قياس للوجه + 3 قياسات للأسنان بدقة معايرة IPD."
        url="https://irisathena.co/ar/"
      />
      <Hero />
      <div className="prismatic-thread" />
      <AnalysisFeatures />
      <div className="prismatic-thread" />
      <Product />
      <Features />
      <UseCases />
      <div className="prismatic-thread" />
      <GovernanceSection />
      <FAQ />
      <div className="prismatic-thread" />
      <Contact />
      <WaitlistForm />
    </Layout>
  );
};

export default IndexAr;

