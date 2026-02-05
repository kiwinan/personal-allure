import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

/**
 * Canada-Specific Homepage
 * Optimized for Canadian market with CAD pricing, Health Canada compliance
 */
const Canada = () => {
  return (
    <Layout showBreadcrumbs={false}>
      <SEO 
        title="IrisAthena | Clinical Facial Analysis AI for Canadian Clinics | CAD Pricing"
        description="Clinical-grade AI facial and dental analysis platform for Canadian aesthetic medicine clinics. Health Canada compliant, trusted by Canadian clinics. CAD pricing available."
        url="https://irisathena.co/ca/"
      />
      
      <section className="py-20 bg-gradient-to-br from-prism-cyan/10 via-prism-violet/10 to-prism-magenta/10">
        <div className="container">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              🇨🇦 Canada
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Clinical-Grade AI Facial Analysis
              <br />
              <span className="text-primary">For Canadian Clinics</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Trusted by Canadian aesthetic medicine clinics. The only platform combining 
              facial AND dental analysis with reliability gating. Health Canada compliant, 
              PIPEDA compliant.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8">
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8">
                View Pricing (CAD)
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">PIPEDA</div>
              <div className="text-muted-foreground">Compliant for Canadian Privacy</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">Health Canada</div>
              <div className="text-muted-foreground">Compliant Medical Software</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">CAD</div>
              <div className="text-muted-foreground">Canadian Dollar Pricing</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Simple, Transparent Pricing (CAD)</h2>
            <p className="text-muted-foreground">No subscriptions, no hidden fees</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="border-2 border-primary rounded-xl p-8 bg-primary/5">
              <h3 className="text-2xl font-bold mb-4">Pay-As-You-Go</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">$13.49</span>
                <span className="text-muted-foreground ml-2">CAD /analysis</span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Complete Facial Analysis Report",
                  "Dental Health Assessment",
                  "PIPEDA Compliant Storage",
                  "Downloadable PDF Results",
                  "Canadian Support",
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
    </Layout>
  );
};

export default Canada;

