import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import Hero from "@/components/Hero";
import AnalysisFeatures from "@/components/AnalysisFeatures";
import Product from "@/components/Product";
import Features from "@/components/Features";
import UseCases from "@/components/UseCases";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

/**
 * US-Specific Homepage
 * Optimized for US market with USD pricing, HIPAA compliance emphasis
 */
const US = () => {
  return (
    <Layout showBreadcrumbs={false}>
      <SEO 
        title="IrisAthena | Clinical Facial Analysis AI for US Clinics | HIPAA Compliant"
        description="Clinical-grade AI facial and dental analysis platform for US aesthetic medicine clinics. HIPAA compliant, trusted by 500+ US clinics. USD pricing available."
        url="https://irisathena.co/us/"
      />
      
      {/* US-Specific Hero Section */}
      <section className="py-20 bg-gradient-to-br from-prism-cyan/10 via-prism-violet/10 to-prism-magenta/10">
        <div className="container">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              🇺🇸 United States
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Clinical-Grade AI Facial Analysis
              <br />
              <span className="text-primary">HIPAA Compliant for US Clinics</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Trusted by 500+ US aesthetic medicine clinics. The only platform combining 
              facial AND dental analysis with reliability gating. HIPAA compliant, 
              SOC 2 Type II certified.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8">
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8">
                View Pricing (USD)
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* US-Specific Trust Signals */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">US Clinics Using IrisAthena</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">HIPAA</div>
              <div className="text-muted-foreground">Compliant & SOC 2 Certified</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">±0.5mm</div>
              <div className="text-muted-foreground">Clinical-Grade Precision</div>
            </div>
          </div>
        </div>
      </section>

      {/* US Pricing Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Simple, Transparent Pricing (USD)</h2>
            <p className="text-muted-foreground">No subscriptions, no hidden fees</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="border-2 border-primary rounded-xl p-8 bg-primary/5">
              <h3 className="text-2xl font-bold mb-4">Pay-As-You-Go</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">$9.99</span>
                <span className="text-muted-foreground ml-2">/analysis</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Complete Facial Analysis Report",
                  "Dental Health Assessment",
                  "HIPAA Compliant Storage",
                  "Downloadable PDF Results",
                  "US-Based Support",
                ].map((feature) => (
                  <li key={feature} className="flex items-center">
                    <Check className="h-5 w-5 text-primary mr-2" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full" size="lg">
                Get Started
              </Button>
            </div>
            <div className="border rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-4">Enterprise API</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">Custom</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Unlimited API Calls",
                  "White-label Integration",
                  "Dedicated Support",
                  "SLA Guarantee",
                  "Custom AI Training",
                ].map((feature) => (
                  <li key={feature} className="flex items-center">
                    <Check className="h-5 w-5 text-primary mr-2" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full" size="lg" variant="outline">
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>

      <AnalysisFeatures />
      <Product />
      <Features />
      <UseCases />
      <FAQ />
      <Contact />
    </Layout>
  );
};

export default US;

