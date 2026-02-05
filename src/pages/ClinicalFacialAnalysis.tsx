import { SEO } from "@/components/SEO";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, Shield, Award, Users, ArrowRight, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

const ClinicalFacialAnalysis = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="Clinical Facial Analysis AI for Aesthetic Medicine | Reliability Grading | IrisAthena"
        description="Clinical-grade AI facial analysis with reliability gating for aesthetic medicine professionals. 15 facial + 3 dental measurements with IPD-calibrated precision. HIPAA compliant, trusted by 500+ clinics."
        url="https://irisathena.co/clinical-facial-analysis"
      />
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-4">
          <div className="container max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
              Clinical Facial Analysis AI
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-cyan via-prism-violet to-prism-magenta">
                for Aesthetic Medicine
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              The only platform combining facial + dental analysis with reliability gating. Structured reports, IPD-calibrated measurements, and clinical-grade precision for aesthetic medicine professionals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-prism-cyan hover:bg-prism-cyan/90">
                <Link to="/contact">Start Free Demo</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* E-E-A-T Section */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Built by Clinicians, for Clinicians</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 rounded-lg border border-border bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <Award className="h-6 w-6 text-prism-cyan" />
                  <h3 className="text-xl font-semibold">Clinical Expertise</h3>
                </div>
                <p className="text-muted-foreground">
                  Founded by <Link to="/about" className="text-prism-cyan underline">Dr. Naela</Link>, a practicing clinician with extensive experience in aesthetic medicine and facial analysis.
                </p>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="h-6 w-6 text-prism-violet" />
                  <h3 className="text-xl font-semibold">Reliability Gating</h3>
                </div>
                <p className="text-muted-foreground">
                  Every analysis receives a reliability grade (A, B, or C) based on video quality, pose, and measurement confidence. Grade A results are consultation-grade.
                </p>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="h-6 w-6 text-prism-magenta" />
                  <h3 className="text-xl font-semibold">Trusted by 500+ Clinics</h3>
                </div>
                <p className="text-muted-foreground">
                  Used by aesthetic medicine professionals worldwide for clinical decision support, patient communication, and treatment planning.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What Makes It Clinical */}
        <section className="py-16 px-4">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">What Makes IrisAthena Clinical-Grade?</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-lg mb-4">
                Unlike cosmetic apps that provide beauty scores or generic assessments, IrisAthena delivers <strong>structured, measurable, and clinically relevant</strong> analysis:
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-prism-cyan mt-1 flex-shrink-0" />
                  <div>
                    <strong>15 Facial Measurements:</strong> IPD, bizygomatic width, alar width, mouth width, philtrum length, forehead height, and 9 more—all with clinical ranges and millimeter precision.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-prism-cyan mt-1 flex-shrink-0" />
                  <div>
                    <strong>3 Dental Measurements:</strong> Facial vs dental midline deviation, gingival display, and buccal corridor—unique to IrisAthena.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-prism-cyan mt-1 flex-shrink-0" />
                  <div>
                    <strong>IPD Calibration:</strong> All measurements are calibrated using Interpupillary Distance (IPD) for accuracy, ensuring consistent results across different video conditions.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-prism-cyan mt-1 flex-shrink-0" />
                  <div>
                    <strong>Reliability Gating:</strong> Each analysis receives a reliability grade based on video quality, pose, and measurement confidence. Only Grade A results are suitable for clinical consultation.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-prism-cyan mt-1 flex-shrink-0" />
                  <div>
                    <strong>Structured Reports:</strong> Clinical reports with measurement ranges, reliability grades, and clinical context—not just scores or ratings.
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Methodology */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Methodology & Clinical Validation</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <h3 className="text-2xl font-semibold mb-4">IPD Calibration</h3>
              <p className="mb-4">
                Interpupillary Distance (IPD) is used as a calibration reference for all facial measurements. This ensures accuracy regardless of video distance, camera angle, or device used. IPD is a stable, measurable reference point that allows for consistent, reproducible measurements.
              </p>
              <h3 className="text-2xl font-semibold mb-4 mt-8">Reliability Gating</h3>
              <p className="mb-4">
                Our reliability gating system evaluates three factors:
              </p>
              <ul className="space-y-2 mb-6">
                <li><strong>Video Quality:</strong> Resolution, lighting, focus, and stability</li>
                <li><strong>Pose:</strong> Face orientation, head position, and symmetry</li>
                <li><strong>Measurement Confidence:</strong> Landmark detection accuracy and measurement precision</li>
              </ul>
              <div className="p-6 rounded-lg border border-border bg-card my-6">
                <h4 className="text-lg font-semibold mb-3">Reliability Grades:</h4>
                <ul className="space-y-2">
                  <li><strong>Grade A (Consultation-grade):</strong> ±1mm accuracy, suitable for clinical consultation</li>
                  <li><strong>Grade B (Informational):</strong> ±2mm accuracy, useful for general assessment</li>
                  <li><strong>Grade C (Limited):</strong> Lower confidence, may require re-capture</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Safety & Limitations */}
        <section className="py-16 px-4">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Safety, Limitations & Clinical Judgment</h2>
            <div className="p-6 rounded-lg border border-amber-500/30 bg-amber-500/5 mb-6">
              <div className="flex items-start gap-3 mb-4">
                <AlertTriangle className="h-6 w-6 text-amber-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Important Clinical Disclaimer</h3>
                  <p className="text-lg mb-4">
                    IrisAthena provides <strong>clinical decision support</strong> for licensed professionals. It is <strong>not a diagnostic tool</strong> and does not replace clinical judgment, patient history, or comprehensive clinical examination.
                  </p>
                </div>
              </div>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Measurements are based on 2D video analysis and may differ from 3D clinical assessments</li>
                <li>• Results should be interpreted in context of patient history, clinical examination, and professional expertise</li>
                <li>• Treatment decisions must be made by qualified clinicians, not by AI recommendations alone</li>
                <li>• For regulatory compliance, see our <Link to="/medical-disclaimer" className="text-prism-cyan underline">Medical Disclaimer</Link></li>
              </ul>
            </div>
            <div className="p-6 rounded-lg border border-green-500/30 bg-green-500/5">
              <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-500" />
                HIPAA Compliant & Secure
              </h3>
              <p className="text-muted-foreground">
                IrisAthena is HIPAA compliant and uses bank-level encryption to protect patient data. All video analysis is processed securely, and patient information is never shared without explicit consent.
              </p>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Clinical Use Cases</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-xl font-semibold mb-3">Aesthetic Consultation</h3>
                <p className="text-muted-foreground mb-4">
                  Use structured measurements and visual reports to communicate treatment options with patients, set realistic expectations, and document consultation findings.
                </p>
                <Link to="/smile-design-ai" className="text-prism-cyan underline text-sm">Learn about smile design →</Link>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-xl font-semibold mb-3">Treatment Planning</h3>
                <p className="text-muted-foreground mb-4">
                  Plan orthodontic, rhinoplasty, or aesthetic procedures using precise measurements and clinical ranges. Document treatment goals and expected outcomes.
                </p>
                <Link to="/facial-dental-midline" className="text-prism-cyan underline text-sm">Learn about midline analysis →</Link>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-xl font-semibold mb-3">Patient Education</h3>
                <p className="text-muted-foreground mb-4">
                  Help patients understand their facial and dental measurements with visual reports and clear explanations. Build trust through transparency.
                </p>
              </div>
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-xl font-semibold mb-3">Clinical Documentation</h3>
                <p className="text-muted-foreground mb-4">
                  Generate structured reports for clinical records, insurance documentation, and treatment planning. All measurements are traceable and reproducible.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4">
          <div className="container max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Ready for Clinical-Grade AI Analysis?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join 500+ clinics using IrisAthena for reliable, structured facial + dental analysis.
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
                <h3 className="text-xl font-semibold mb-2">What is reliability gating in facial analysis?</h3>
                <p className="text-muted-foreground">
                  Reliability gating is a quality control system that grades each analysis (A, B, or C) based on video quality, pose, and measurement confidence. Grade A results are consultation-grade with ±1mm accuracy, suitable for clinical use. This ensures clinicians know when measurements are reliable and when re-capture may be needed.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">How accurate is IPD calibration?</h3>
                <p className="text-muted-foreground">
                  IPD (Interpupillary Distance) calibration ensures consistent, accurate measurements regardless of video distance or camera angle. For Grade A reliability, measurements are within ±1mm of clinical standards. IPD is a stable reference point that allows for reproducible measurements across different capture conditions.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Is AI facial analysis safe for clinical use?</h3>
                <p className="text-muted-foreground">
                  IrisAthena is designed as clinical decision support for licensed professionals, not as a diagnostic tool. All measurements should be interpreted by qualified clinicians in context of patient history and clinical examination. The platform is HIPAA compliant and uses bank-level encryption to protect patient data.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">What makes IrisAthena different from cosmetic apps?</h3>
                <p className="text-muted-foreground">
                  Unlike cosmetic apps that provide beauty scores or generic assessments, IrisAthena delivers structured, measurable, clinically relevant analysis. We provide 15 facial + 3 dental measurements with IPD-calibrated precision, reliability grading, and clinical context—not just scores or ratings. Our platform is built by clinicians, for clinicians, with a focus on treatment planning and patient communication.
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

export default ClinicalFacialAnalysis;

