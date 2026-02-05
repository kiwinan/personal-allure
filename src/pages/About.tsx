import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container max-w-4xl py-12">
        <h1 className="text-4xl font-bold mb-8">About IrisAthena</h1>
        
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <div className="bg-gradient-to-br from-prism-cyan/10 via-prism-violet/10 to-prism-magenta/10 p-8 rounded-xl mb-12 border border-prism-cyan/20">
            <h2 className="text-2xl font-semibold mb-4 mt-0">Our Mission</h2>
            <p className="text-lg mb-0">
              To empower aesthetic medicine and dental professionals with clinical-grade AI analysis tools 
              that improve consultation quality, patient communication, and treatment planning—while maintaining 
              the highest standards of reliability and transparency.
            </p>
          </div>

          <h2 className="text-3xl font-bold mb-6">Founded by Clinicians, for Clinicians</h2>
          
          <div className="bg-muted/30 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold mt-0 mb-3">Dr. Naela — Founder & Clinical Director</h3>
            <p>
              IrisAthena was founded by <strong>Dr. Naela</strong>, a practicing clinician with extensive experience 
              in aesthetic medicine and facial analysis. Frustrated by the limitations of existing tools—expensive 
              hardware systems that were out of reach for many clinics, and consumer beauty apps that lacked 
              clinical rigor—Dr. Naela set out to create a solution that bridges the gap.
            </p>
            <p className="mb-0">
              <strong>Professional Background:</strong>
            </p>
            <ul className="mt-2 mb-0">
              <li>Licensed healthcare professional with clinical practice in aesthetic medicine</li>
              <li>Expertise in facial aesthetics, anthropometric analysis, and patient consultation</li>
              <li>Founder of Allure Essences aesthetic clinic</li>
              <li>Advocate for evidence-based aesthetic medicine and patient safety</li>
            </ul>
          </div>

          <h2 className="text-3xl font-bold mb-6 mt-12">Why IrisAthena Exists</h2>
          
          <h3 className="text-xl font-semibold mb-4">The Problem We Solve</h3>
          <p>
            Traditional facial analysis systems require:
          </p>
          <ul>
            <li><strong>$50,000–$200,000 hardware investments</strong> (VECTRA, Canfield systems)</li>
            <li><strong>Dedicated imaging rooms</strong> and specialized training</li>
            <li><strong>Long turnaround times</strong> for analysis results</li>
            <li><strong>Limited accessibility</strong> for small clinics and solo practitioners</li>
          </ul>
          <p>
            Meanwhile, consumer beauty apps offer convenience but lack:
          </p>
          <ul>
            <li><strong>Clinical-grade accuracy</strong></li>
            <li><strong>Reliability gating</strong> (quality control)</li>
            <li><strong>Professional reporting</strong> suitable for clinical documentation</li>
            <li><strong>Evidence-based measurements</strong></li>
          </ul>

          <h3 className="text-xl font-semibold mb-4 mt-8">Our Approach: Clinical Rigor Meets Accessibility</h3>
          <p>
            IrisAthena is built on three core principles:
          </p>
          
          <div className="space-y-6">
            <div className="bg-muted/30 p-6 rounded-lg">
              <h4 className="text-lg font-semibold mb-2 mt-0">1. Reliability Gating™</h4>
              <p className="mb-0">
                Unlike generic AI systems, we include quality control at every step. If capture conditions 
                (pose, lighting, calibration) don't meet clinical standards, we tell you—and adjust confidence 
                levels accordingly. This transparency is what makes our platform suitable for professional use.
              </p>
            </div>

            <div className="bg-muted/30 p-6 rounded-lg">
              <h4 className="text-lg font-semibold mb-2 mt-0">2. Evidence-Based Measurements</h4>
              <p className="mb-0">
                Every metric we report is grounded in established anthropometric literature. We cite our 
                sources, define our landmarks, and explain our methodology—because clinical decisions 
                deserve transparent foundations.
              </p>
            </div>

            <div className="bg-muted/30 p-6 rounded-lg">
              <h4 className="text-lg font-semibold mb-2 mt-0">3. Decision Support, Not Diagnosis</h4>
              <p className="mb-0">
                We are explicit about what we are (a consultation support tool) and what we're not 
                (a diagnostic device). This clarity protects both clinicians and patients, and aligns 
                with best practices in clinical AI deployment.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold mb-6 mt-12">Our Unique Position</h2>
          <p>
            IrisAthena is the only platform that combines:
          </p>
          <ul>
            <li><strong>Clinical-grade accuracy</strong> (comparable to hardware systems)</li>
            <li><strong>Software-only deployment</strong> (no hardware required)</li>
            <li><strong>Real-time analysis</strong> (results in minutes, not days)</li>
            <li><strong>Dual facial + dental analysis</strong> (integrated aesthetic assessment)</li>
            <li><strong>Reliability gating</strong> (transparent quality control)</li>
            <li><strong>Affordable pricing</strong> (accessible to clinics of all sizes)</li>
          </ul>

          <h2 className="text-3xl font-bold mb-6 mt-12">Who We Serve</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-muted/30 p-6 rounded-lg">
              <h4 className="text-lg font-semibold mb-2 mt-0">Aesthetic Medicine Professionals</h4>
              <ul className="mb-0">
                <li>Plastic surgeons</li>
                <li>Dermatologists</li>
                <li>Aesthetic physicians</li>
                <li>Injectors (Botox/filler specialists)</li>
                <li>Medspas and aesthetic clinics</li>
              </ul>
            </div>
            <div className="bg-muted/30 p-6 rounded-lg">
              <h4 className="text-lg font-semibold mb-2 mt-0">Dental Professionals</h4>
              <ul className="mb-0">
                <li>Cosmetic dentists</li>
                <li>Prosthodontists</li>
                <li>Orthodontists</li>
                <li>Oral & maxillofacial surgeons</li>
                <li>Dental aesthetic specialists</li>
              </ul>
            </div>
          </div>

          <h2 className="text-3xl font-bold mb-6 mt-12">Our Commitment to Safety & Ethics</h2>
          <ul>
            <li><strong>Non-diagnostic positioning:</strong> We never claim to diagnose medical conditions</li>
            <li><strong>Professional use only:</strong> Our platform is designed for licensed healthcare providers</li>
            <li><strong>Patient privacy:</strong> GDPR-compliant infrastructure, with HIPAA-readiness in development</li>
            <li><strong>Transparent methodology:</strong> We publish our measurement definitions and reference populations</li>
            <li><strong>Continuous improvement:</strong> Regular updates based on clinical feedback and emerging research</li>
          </ul>

          <h2 className="text-3xl font-bold mb-6 mt-12">Business Information</h2>
          <div className="bg-muted/30 p-6 rounded-lg">
            <p className="mb-2"><strong>Legal Entity:</strong> Allure Essences LLC</p>
            <p className="mb-2"><strong>Jurisdiction:</strong> Wyoming, United States</p>
            <p className="mb-2"><strong>Founded:</strong> 2025</p>
            <p className="mb-2"><strong>Clinical Practice:</strong> Jordan</p>
            <p className="mb-0"><strong>Platform Launch:</strong> January 2026</p>
          </div>

          <h2 className="text-3xl font-bold mb-6 mt-12">Get in Touch</h2>
          <p>
            We welcome inquiries from healthcare professionals, clinics, and industry partners.
          </p>
          <div className="bg-gradient-to-br from-prism-cyan/10 to-prism-violet/10 p-6 rounded-lg border border-prism-cyan/20">
            <p className="mb-2"><strong>Clinical Inquiries:</strong> <a href="mailto:drnaela@alluressences.com" className="text-prism-cyan hover:underline">drnaela@alluressences.com</a></p>
            <p className="mb-2"><strong>Partnership Opportunities:</strong> <a href="mailto:drnaela@alluressences.com" className="text-prism-cyan hover:underline">drnaela@alluressences.com</a></p>
            <p className="mb-0"><strong>Response Time:</strong> We typically respond within 24-48 hours (business days)</p>
          </div>

          <div className="mt-12 p-6 bg-muted/30 rounded-lg">
            <p className="text-sm mb-0">
              <strong>Note:</strong> IrisAthena is a clinical decision support tool, not a diagnostic device. 
              For our full medical disclaimer, please visit our <a href="/medical-disclaimer" className="text-prism-cyan hover:underline">Medical Disclaimer</a> page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

