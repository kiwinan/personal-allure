import { SEO } from "@/components/SEO";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Code, Zap, Shield, ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const API = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="Aesthetic Analysis API | White-Label Clinic Integration | IrisAthena"
        description="Aesthetic analysis API for white-label clinic integration. Facial + dental analysis endpoints with reliability gating. HIPAA compliant, scalable, developer-friendly."
        url="https://irisathena.co/api"
      />
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-4">
          <div className="container max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
              Aesthetic Analysis API
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-cyan via-prism-violet to-prism-magenta">
                White-Label / Clinic Integration
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Integrate clinical-grade facial + dental analysis into your clinic management system, patient portal, or custom application. RESTful API with comprehensive documentation, HIPAA compliance, and scalable infrastructure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-prism-cyan hover:bg-prism-cyan/90">
                <Link to="/contact">Request API Access</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#docs">View Documentation</a>
              </Button>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">API Features</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 rounded-lg border border-border bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <Code className="h-6 w-6 text-prism-cyan" />
                  <h3 className="text-xl font-semibold">RESTful API</h3>
                </div>
                <p className="text-muted-foreground">
                  Clean, RESTful endpoints with JSON responses. Easy integration with any programming language or framework.
                </p>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="h-6 w-6 text-prism-violet" />
                  <h3 className="text-xl font-semibold">Fast & Scalable</h3>
                </div>
                <p className="text-muted-foreground">
                  Sub-5 second analysis response times. Auto-scaling infrastructure handles high-volume clinic workflows.
                </p>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="h-6 w-6 text-prism-magenta" />
                  <h3 className="text-xl font-semibold">HIPAA Compliant</h3>
                </div>
                <p className="text-muted-foreground">
                  Bank-level encryption, BAA available, audit logs, and secure data handling. Built for healthcare compliance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-16 px-4">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Integration Use Cases</h2>
            <div className="space-y-6">
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-xl font-semibold mb-3">Clinic Management Systems</h3>
                <p className="text-muted-foreground mb-4">
                  Integrate facial + dental analysis directly into your EMR or clinic management software. Patients can upload videos through your portal, and analysis results are automatically stored in patient records.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-prism-cyan mt-1 flex-shrink-0" />
                    <span>Automatic patient record updates</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-prism-cyan mt-1 flex-shrink-0" />
                    <span>Seamless workflow integration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-prism-cyan mt-1 flex-shrink-0" />
                    <span>Custom branding and white-label options</span>
                  </li>
                </ul>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-xl font-semibold mb-3">Patient Portals</h3>
                <p className="text-muted-foreground mb-4">
                  Add facial analysis capabilities to your patient portal. Patients can upload videos, view results, and access educational content—all within your branded experience.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-prism-cyan mt-1 flex-shrink-0" />
                    <span>Patient self-service analysis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-prism-cyan mt-1 flex-shrink-0" />
                    <span>Automated report generation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-prism-cyan mt-1 flex-shrink-0" />
                    <span>Secure video upload and storage</span>
                  </li>
                </ul>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-xl font-semibold mb-3">Custom Applications</h3>
                <p className="text-muted-foreground mb-4">
                  Build your own aesthetic analysis application using our API. Perfect for specialized workflows, research projects, or unique clinic requirements.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-prism-cyan mt-1 flex-shrink-0" />
                    <span>Full API access with comprehensive documentation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-prism-cyan mt-1 flex-shrink-0" />
                    <span>Webhook support for real-time notifications</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-prism-cyan mt-1 flex-shrink-0" />
                    <span>Developer-friendly SDKs and examples</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* API Endpoints Preview */}
        <section className="py-16 px-4 bg-muted/30" id="docs">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">API Endpoints</h2>
            <div className="space-y-6">
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-xl font-semibold mb-3 font-mono">POST /api/v1/analyze</h3>
                <p className="text-muted-foreground mb-4">
                  Submit a video for facial + dental analysis. Returns structured report with measurements, reliability grade, and clinical context.
                </p>
                <div className="bg-muted p-4 rounded-lg font-mono text-sm overflow-x-auto">
                  <pre>{`{
  "video_url": "https://...",
  "options": {
    "reliability_threshold": "A",
    "include_dental": true
  }
}`}</pre>
                </div>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-xl font-semibold mb-3 font-mono">GET /api/v1/reports/{`{report_id}`}</h3>
                <p className="text-muted-foreground mb-4">
                  Retrieve a completed analysis report by ID. Includes all measurements, reliability grade, and downloadable report PDF.
                </p>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-xl font-semibold mb-3 font-mono">GET /api/v1/health</h3>
                <p className="text-muted-foreground mb-4">
                  Health check endpoint for monitoring API availability and response times.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Security & Compliance */}
        <section className="py-16 px-4">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Security & Compliance</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-lg border border-green-500/30 bg-green-500/5">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-green-500" />
                  HIPAA Compliant
                </h3>
                <p className="text-muted-foreground">
                  Full HIPAA compliance with Business Associate Agreement (BAA) available. All data encrypted in transit and at rest.
                </p>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-xl font-semibold mb-3">Authentication</h3>
                <p className="text-muted-foreground">
                  API key authentication with role-based access control. OAuth 2.0 support available for enterprise integrations.
                </p>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-xl font-semibold mb-3">Audit Logs</h3>
                <p className="text-muted-foreground">
                  Comprehensive audit logging for all API requests. Track usage, monitor access, and maintain compliance records.
                </p>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-xl font-semibold mb-3">Data Retention</h3>
                <p className="text-muted-foreground">
                  Configurable data retention policies. Automatic deletion options available for compliance with data protection regulations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">API Pricing</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Flexible pricing based on usage volume. Contact us for custom enterprise pricing and dedicated support.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-xl font-semibold mb-2">Starter</h3>
                <p className="text-3xl font-bold mb-4">$0.50<span className="text-sm text-muted-foreground">/analysis</span></p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Up to 1,000 analyses/month</li>
                  <li>• Standard support</li>
                  <li>• API documentation</li>
                </ul>
              </div>
              <div className="p-6 rounded-lg border border-prism-cyan bg-prism-cyan/5">
                <h3 className="text-xl font-semibold mb-2">Professional</h3>
                <p className="text-3xl font-bold mb-4">$0.35<span className="text-sm text-muted-foreground">/analysis</span></p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Up to 10,000 analyses/month</li>
                  <li>• Priority support</li>
                  <li>• Custom integrations</li>
                </ul>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-xl font-semibold mb-2">Enterprise</h3>
                <p className="text-3xl font-bold mb-4">Custom</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Unlimited analyses</li>
                  <li>• Dedicated support</li>
                  <li>• White-label options</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4">
          <div className="container max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Integrate?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Get API access and start building with clinical-grade facial + dental analysis.
            </p>
            <Button asChild size="lg" className="bg-prism-cyan hover:bg-prism-cyan/90">
              <Link to="/contact">
                Request API Access
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default API;

