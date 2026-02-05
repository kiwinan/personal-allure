import React from "react";

const MedicalDisclaimer = () => {
  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container max-w-4xl py-12">
        <h1 className="text-4xl font-bold mb-8">Medical Disclaimer</h1>
        
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <div className="bg-muted/30 border-l-4 border-prism-cyan p-6 mb-8 rounded-r-lg">
            <h2 className="text-2xl font-semibold mb-4 mt-0">Clinical Decision Support Tool — Not Diagnostic</h2>
            <p className="text-lg font-medium mb-0">
              IrisAthena is a clinical decision support software designed to assist healthcare professionals 
              in aesthetic consultations. It is NOT a diagnostic tool.
            </p>
          </div>

          <h3 className="text-xl font-semibold mt-8 mb-4">Intended Use</h3>
          <p>
            IrisAthena provides <strong>informational analysis</strong> to support aesthetic consultations 
            and clinician–patient communication. The platform is intended for use by:
          </p>
          <ul>
            <li>Licensed healthcare professionals (physicians, dentists, aesthetic practitioners)</li>
            <li>Clinical settings (aesthetic clinics, dental practices, medspas)</li>
            <li>Consultation and treatment planning support</li>
          </ul>

          <h3 className="text-xl font-semibold mt-8 mb-4">What IrisAthena Is NOT</h3>
          <ul>
            <li><strong>Not a diagnostic device:</strong> IrisAthena does not diagnose medical conditions, diseases, or disorders.</li>
            <li><strong>Not a substitute for clinical judgment:</strong> Results should be interpreted by qualified healthcare professionals in conjunction with clinical examination and patient history.</li>
            <li><strong>Not for direct patient use:</strong> The platform is designed for professional use with clinical oversight.</li>
            <li><strong>Not a treatment recommendation:</strong> Any suggested treatment pathways are informational only and require professional clinical assessment.</li>
          </ul>

          <h3 className="text-xl font-semibold mt-8 mb-4">Important Limitations</h3>
          <p>
            Analysis results may be affected by:
          </p>
          <ul>
            <li>Capture conditions (pose, lighting, camera quality, distance from subject)</li>
            <li>Video/image quality and resolution</li>
            <li>Calibration accuracy</li>
            <li>Subject characteristics (facial hair, makeup, expressions)</li>
            <li>Technical limitations of computer vision and AI systems</li>
          </ul>
          <p>
            All measurements should be considered approximate and validated through clinical examination 
            when precise measurements are required for treatment planning.
          </p>

          <h3 className="text-xl font-semibold mt-8 mb-4">Regulatory Status</h3>
          <p>
            IrisAthena is software designed for clinical decision support and consultation efficiency. 
            It is not cleared or approved by the FDA, CE, or any other medical device regulatory authority 
            as a medical device. The software does not claim to diagnose, treat, cure, or prevent any disease or medical condition.
          </p>

          <h3 className="text-xl font-semibold mt-8 mb-4">Professional Responsibility</h3>
          <p>
            Healthcare professionals using IrisAthena are responsible for:
          </p>
          <ul>
            <li>Independently verifying all analysis results</li>
            <li>Making clinical decisions based on their professional judgment and expertise</li>
            <li>Obtaining informed consent from patients</li>
            <li>Complying with all applicable laws, regulations, and professional standards</li>
            <li>Maintaining patient privacy and data security</li>
          </ul>

          <h3 className="text-xl font-semibold mt-8 mb-4">For Patients</h3>
          <p>
            If you are a patient who has received an IrisAthena analysis report:
          </p>
          <ul>
            <li>This report should be reviewed and interpreted by your healthcare provider</li>
            <li>Do not make treatment decisions based solely on this report</li>
            <li>Discuss any questions or concerns with your qualified healthcare professional</li>
            <li>This report is not a medical diagnosis</li>
          </ul>

          <h3 className="text-xl font-semibold mt-8 mb-4">Liability Disclaimer</h3>
          <p>
            IrisAthena and its affiliates provide this software "as is" without warranty of any kind. 
            We do not accept liability for clinical decisions made using this software. Healthcare 
            professionals remain solely responsible for patient care decisions.
          </p>

          <div className="bg-muted/30 p-6 mt-8 rounded-lg">
            <p className="mb-0 text-sm">
              <strong>Last Updated:</strong> January 31, 2026<br />
              <strong>Contact:</strong> For questions about this disclaimer, please contact <a href="mailto:drnaela@alluressences.com" className="text-prism-cyan hover:underline">drnaela@alluressences.com</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicalDisclaimer;

