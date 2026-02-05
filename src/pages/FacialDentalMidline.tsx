import { SEO } from "@/components/SEO";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, Scan, ArrowRight, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";

const FacialDentalMidline = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="Facial Midline vs Dental Midline | AI Assessment for Smile Balance | IrisAthena"
        description="Facial midline vs dental midline analysis with AI. Measure midline deviation for orthodontic and smile design planning. IPD-calibrated precision. Clinical-grade assessment."
        url="https://irisathena.co/facial-dental-midline"
      />
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-4">
          <div className="container max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
              Facial Midline vs Dental Midline
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-cyan via-prism-violet to-prism-magenta">
                AI Assessment for Smile Balance
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              The only AI platform that measures both facial midline and dental midline alignment. Essential for orthodontic treatment planning, smile design, and aesthetic assessment. IPD-calibrated precision for clinical accuracy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-prism-cyan hover:bg-prism-cyan/90">
                <Link to="/contact">Start Free Demo</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/smile-design-ai">Learn About Smile Design</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Definition */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">What is Facial-Dental Midline Analysis?</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-lg mb-4">
                <strong>Facial midline</strong> is an imaginary vertical line that divides the face into left and right halves, typically running through the center of the nose, philtrum, and chin. <strong>Dental midline</strong> is the vertical line between the two central incisors.
              </p>
              <p className="text-lg mb-4">
                When these midlines are misaligned, it can affect smile symmetry and overall facial harmony. <strong>IrisAthena is the only platform</strong> that measures both midlines and calculates their deviation (Δ) in millimeters with IPD-calibrated precision.
              </p>
              <div className="p-6 rounded-lg border border-prism-cyan/30 bg-prism-cyan/5 my-6">
                <p className="text-lg font-semibold mb-2">Optimal Alignment:</p>
                <p className="text-muted-foreground">
                  Facial and dental midlines should align within 0-2mm for optimal aesthetic balance. Deviations greater than 2mm may indicate treatment needs for orthodontics, restorative dentistry, or aesthetic procedures.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why It Matters */}
        <section className="py-16 px-4">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Why Midline Alignment Matters</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-xl font-semibold mb-3">For Orthodontists</h3>
                <p className="text-muted-foreground mb-4">
                  Midline deviation is a key diagnostic indicator for orthodontic treatment planning. Understanding the relationship between facial and dental midlines helps determine:
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-prism-cyan mt-1 flex-shrink-0" />
                    <span>Whether correction is primarily dental or skeletal</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-prism-cyan mt-1 flex-shrink-0" />
                    <span>Treatment approach (orthodontics vs orthognathic surgery)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-prism-cyan mt-1 flex-shrink-0" />
                    <span>Expected aesthetic outcomes</span>
                  </li>
                </ul>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-xl font-semibold mb-3">For Aesthetic Dentists</h3>
                <p className="text-muted-foreground mb-4">
                  In smile design, midline alignment affects overall facial harmony. Our AI helps clinicians:
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-prism-cyan mt-1 flex-shrink-0" />
                    <span>Plan veneer or crown placement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-prism-cyan mt-1 flex-shrink-0" />
                    <span>Communicate aesthetic goals with patients</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-prism-cyan mt-1 flex-shrink-0" />
                    <span>Document treatment planning decisions</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">How IrisAthena Measures Midline Deviation</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <ol className="space-y-4 mb-6">
                <li>
                  <strong>Facial Midline Detection:</strong> Our AI identifies the facial midline by analyzing facial landmarks, including the center of the nose, philtrum, and chin. This is calibrated using IPD (Interpupillary Distance) for accuracy.
                </li>
                <li>
                  <strong>Dental Midline Detection:</strong> The AI locates the dental midline by identifying the space between the two central incisors.
                </li>
                <li>
                  <strong>Deviation Calculation:</strong> The system calculates the horizontal deviation (Δ) between the facial and dental midlines in millimeters.
                </li>
                <li>
                  <strong>Reliability Grading:</strong> Each measurement receives a reliability grade (A, B, or C) based on video quality, pose, and measurement confidence. Grade A results are consultation-grade with ±1mm accuracy.
                </li>
              </ol>
              <div className="p-6 rounded-lg border border-border bg-card my-6">
                <h3 className="text-xl font-semibold mb-3">Sample Measurement:</h3>
                <p className="text-lg mb-2">
                  <strong>Facial vs Dental Midline Δ: 1.2mm</strong>
                </p>
                <p className="text-muted-foreground">
                  This indicates the dental midline is 1.2mm to the right (or left) of the facial midline. Within the optimal range (0-2mm), this deviation is considered acceptable for most aesthetic goals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Clinical Context */}
        <section className="py-16 px-4">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Clinical Context & Interpretation</h2>
            <div className="space-y-6">
              <div className="p-6 rounded-lg border border-green-500/30 bg-green-500/5">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Optimal Range (0-2mm)
                </h3>
                <p className="text-muted-foreground">
                  Midline deviations within 0-2mm are generally considered acceptable and may not require treatment. However, patient perception and aesthetic goals should be considered.
                </p>
              </div>
              <div className="p-6 rounded-lg border border-amber-500/30 bg-amber-500/5">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-amber-500" />
                  Moderate Deviation (2-4mm)
                </h3>
                <p className="text-muted-foreground">
                  Deviations between 2-4mm may be noticeable and could benefit from orthodontic or restorative treatment. Clinical judgment and patient goals determine treatment necessity.
                </p>
              </div>
              <div className="p-6 rounded-lg border border-red-500/30 bg-red-500/5">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-red-500" />
                  Significant Deviation (&gt;4mm)
                </h3>
                <p className="text-muted-foreground">
                  Deviations greater than 4mm are typically noticeable and may indicate skeletal asymmetry or significant dental misalignment. Comprehensive evaluation and treatment planning are recommended.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Limitations */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Limitations & Clinical Judgment</h2>
            <div className="p-6 rounded-lg border border-amber-500/30 bg-amber-500/5">
              <p className="text-lg mb-4">
                <strong>Important:</strong> Midline measurements are tools for clinical decision support, not diagnostic determinations.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Measurements are based on 2D video analysis and may differ from 3D clinical assessments</li>
                <li>• Facial asymmetry (natural or acquired) can affect midline interpretation</li>
                <li>• Patient perception and aesthetic goals may differ from numerical measurements</li>
                <li>• Treatment decisions must be made by qualified clinicians based on comprehensive evaluation</li>
                <li>• See our <Link to="/medical-disclaimer" className="text-prism-cyan underline">Medical Disclaimer</Link> for regulatory compliance information</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4">
          <div className="container max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Measure Midline Alignment?</h2>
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
                <h3 className="text-xl font-semibold mb-2">What is the difference between facial midline and dental midline?</h3>
                <p className="text-muted-foreground">
                  The facial midline is an imaginary vertical line dividing the face into left and right halves, typically running through the center of the nose, philtrum, and chin. The dental midline is the vertical line between the two central incisors. When these align, it creates optimal facial-dental harmony.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">How accurate is AI midline measurement?</h3>
                <p className="text-muted-foreground">
                  IrisAthena uses IPD-calibrated measurements and reliability gating to ensure clinical-grade accuracy. For consultation-grade results (Grade A), measurements are within ±1mm of clinical standards. However, AI measurements should always be interpreted by qualified clinicians in context of patient history and clinical examination.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">What is a normal midline deviation?</h3>
                <p className="text-muted-foreground">
                  Midline deviations of 0-2mm are generally considered within the optimal range and may not require treatment. Deviations of 2-4mm may be noticeable, while deviations greater than 4mm are typically significant and may indicate treatment needs. However, patient perception and aesthetic goals should always be considered.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Can midline deviation be corrected?</h3>
                <p className="text-muted-foreground">
                  Yes, midline deviations can often be corrected through orthodontic treatment, restorative dentistry, or in some cases, orthognathic surgery. The appropriate treatment depends on the cause of the deviation (dental vs skeletal), severity, and patient goals. Consultation with a qualified clinician is essential for treatment planning.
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

export default FacialDentalMidline;

