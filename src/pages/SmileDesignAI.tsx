import { SEO } from "@/components/SEO";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, Smile, Eye, Scan, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const SmileDesignAI = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="Digital Smile Design AI | Facial-Dental Harmony Analysis | IrisAthena"
        description="Digital smile design AI platform with gingival display assessment and buccal corridor measurement. The ONLY platform combining facial + dental analysis for comprehensive smile design. Clinical-grade precision for aesthetic professionals."
        url="https://irisathena.co/smile-design-ai"
      />
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-4">
          <div className="container max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
              Digital Smile Design AI
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-cyan via-prism-violet to-prism-magenta">
                Facial-Dental Harmony, Explained
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              The only clinical-grade AI platform that combines facial aesthetics + dental analysis for comprehensive smile design. Measure gingival display, buccal corridors, and facial harmony with IPD-calibrated precision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-prism-cyan hover:bg-prism-cyan/90">
                <Link to="/contact">Start Free Demo</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/clinical-facial-analysis">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* What It Is */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">What is Digital Smile Design AI?</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-lg mb-4">
                <strong>Facial-dental harmony analysis</strong> is a structured assessment that evaluates how facial features and dental aesthetics work together to create a balanced, natural smile. Unlike cosmetic apps that focus only on teeth whitening or basic symmetry, IrisAthena's digital smile design AI measures:
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-prism-cyan mt-1 flex-shrink-0" />
                  <span><strong>Gingival Display:</strong> The amount of gum tissue visible when smiling (optimal range: -2mm to +2mm)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-prism-cyan mt-1 flex-shrink-0" />
                  <span><strong>Buccal Corridor:</strong> The dark spaces between the corners of the mouth and the cheeks (optimal: 10-20% of smile width)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-prism-cyan mt-1 flex-shrink-0" />
                  <span><strong>Facial-Dental Midline Alignment:</strong> How the dental midline relates to the facial midline (optimal: within 2mm)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-prism-cyan mt-1 flex-shrink-0" />
                  <span><strong>Smile Arc:</strong> The curvature of the upper teeth relative to the lower lip</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* What It Measures */}
        <section className="py-16 px-4">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">What It Measures</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-lg border border-border bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <Smile className="h-6 w-6 text-prism-magenta" />
                  <h3 className="text-xl font-semibold">Gingival Display Assessment</h3>
                </div>
                <p className="text-muted-foreground">
                  Measures the amount of gum tissue visible during a smile. Too much gingival display (gummy smile) or too little can affect aesthetic balance. Our AI provides millimeter-precise measurements with clinical context.
                </p>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="h-6 w-6 text-prism-cyan" />
                  <h3 className="text-xl font-semibold">Buccal Corridor Analysis</h3>
                </div>
                <p className="text-muted-foreground">
                  Evaluates the dark spaces between the corners of the mouth and cheeks. Optimal buccal corridors (10-20% of smile width) create a natural, balanced appearance. Too wide or too narrow can indicate treatment needs.
                </p>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <Scan className="h-6 w-6 text-prism-violet" />
                  <h3 className="text-xl font-semibold">Facial-Dental Midline</h3>
                </div>
                <p className="text-muted-foreground">
                  Compares the dental midline to the facial midline. Misalignment can affect smile symmetry and overall facial harmony. Our AI measures the deviation in millimeters with IPD-calibrated precision.
                </p>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <Smile className="h-6 w-6 text-prism-cyan" />
                  <h3 className="text-xl font-semibold">Smile Arc Analysis</h3>
                </div>
                <p className="text-muted-foreground">
                  Evaluates the curvature of the upper teeth relative to the lower lip. An ideal smile arc follows the curvature of the lower lip, creating natural harmony between dental and facial aesthetics.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why It Matters */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Why Facial-Dental Harmony Matters</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-lg mb-4">
                Traditional smile design tools focus only on teeth, ignoring how dental aesthetics interact with facial features. This can lead to:
              </p>
              <ul className="space-y-2 mb-6">
                <li>• Smiles that look "fake" or unnatural</li>
                <li>• Treatment plans that don't account for facial proportions</li>
                <li>• Patient dissatisfaction despite technically correct dental work</li>
              </ul>
              <p className="text-lg mb-4">
                <strong>IrisAthena is the only platform</strong> that combines 15 facial measurements + 3 dental measurements to provide a comprehensive view of smile aesthetics. This integrated approach helps clinicians:
              </p>
              <ul className="space-y-2 mb-6">
                <li>• Create treatment plans that enhance overall facial harmony</li>
                <li>• Communicate with patients using visual, data-driven insights</li>
                <li>• Predict aesthetic outcomes before treatment begins</li>
                <li>• Document clinical decisions with structured, reliable measurements</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Limitations */}
        <section className="py-16 px-4">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Limitations & Clinical Context</h2>
            <div className="p-6 rounded-lg border border-amber-500/30 bg-amber-500/5">
              <p className="text-lg mb-4">
                <strong>Important:</strong> IrisAthena provides clinical decision support for licensed professionals. It is not a diagnostic tool and does not replace clinical judgment.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Measurements are based on 2D video analysis and may vary from 3D clinical assessments</li>
                <li>• Results should be interpreted in context of patient history, clinical examination, and professional expertise</li>
                <li>• Treatment decisions must be made by qualified clinicians, not by AI recommendations alone</li>
                <li>• For regulatory compliance, see our <Link to="/medical-disclaimer" className="text-prism-cyan underline">Medical Disclaimer</Link></li>
              </ul>
            </div>
          </div>
        </section>

        {/* Sample Report */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Sample Report Preview</h2>
            <p className="text-lg text-muted-foreground mb-8">
              IrisAthena generates structured reports with reliability grading, measurement ranges, and clinical context. See a <Link to="/" className="text-prism-cyan underline">sample report on our homepage</Link>.
            </p>
            <div className="p-6 rounded-lg border border-border bg-card">
              <h3 className="text-xl font-semibold mb-4">Report Includes:</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-prism-cyan" />
                  <span>Gingival Display: 1.0mm (optimal range: -2 to +2mm)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-prism-cyan" />
                  <span>Buccal Corridor: 15% (optimal range: 10-20%)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-prism-cyan" />
                  <span>Facial vs Dental Midline Δ: 1.2mm (optimal: 0-2mm)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-prism-cyan" />
                  <span>Reliability Grade: A (Consultation-grade)</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4">
          <div className="container max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Smile Design Practice?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join 500+ clinics using IrisAthena for clinical-grade facial + dental analysis.
            </p>
            <Button asChild size="lg" className="bg-prism-cyan hover:bg-prism-cyan/90">
              <Link to="/contact">
                Start Free Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* FAQ Section (PAA Triggers) */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-2">What is digital smile design?</h3>
                <p className="text-muted-foreground">
                  Digital smile design is a comprehensive approach to smile aesthetics that combines facial analysis with dental measurements. Unlike traditional methods that focus only on teeth, digital smile design evaluates how dental aesthetics interact with facial features to create natural, harmonious smiles.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">How do you measure gingival display?</h3>
                <p className="text-muted-foreground">
                  Gingival display is measured as the vertical distance between the upper lip and the gum line when smiling. IrisAthena uses IPD-calibrated video analysis to provide millimeter-precise measurements. Optimal gingival display ranges from -2mm (no gum visible) to +2mm (slight gum show).
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">What is the buccal corridor and why does it matter?</h3>
                <p className="text-muted-foreground">
                  The buccal corridor refers to the dark spaces between the corners of the mouth and the cheeks when smiling. Optimal buccal corridors (10-20% of smile width) create a natural, balanced appearance. Too wide corridors can make smiles look narrow, while too narrow corridors can appear "toothy" or unnatural.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Is AI facial analysis accurate?</h3>
                <p className="text-muted-foreground">
                  IrisAthena uses IPD-calibrated measurements and reliability gating to ensure clinical-grade accuracy. Our system provides reliability grades (A, B, C) based on video quality, pose, and measurement confidence. For consultation-grade results (Grade A), measurements are within ±1mm of clinical standards. However, AI analysis should always be interpreted by qualified clinicians in context of patient history and clinical examination.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SmileDesignAI;

