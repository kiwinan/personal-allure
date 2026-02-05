import React from "react";
import { Mail, Clock, MapPin, Linkedin, Twitter } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container max-w-4xl py-12">
        <h1 className="text-4xl font-bold mb-8">Contact Us</h1>
        
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-xl mb-12">
            We welcome inquiries from healthcare professionals, clinics, and industry partners. 
            Whether you're interested in using IrisAthena, exploring partnerships, or have questions 
            about our platform, we're here to help.
          </p>

          <div className="grid md:grid-cols-2 gap-8 not-prose mb-12">
            {/* Email */}
            <div className="bg-gradient-to-br from-prism-cyan/10 to-prism-violet/10 p-8 rounded-xl border border-prism-cyan/20">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-prism-cyan/20 rounded-lg">
                  <Mail className="w-6 h-6 text-prism-cyan" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Email</h3>
                  <p className="text-muted-foreground mb-3">Primary contact for all inquiries</p>
                  <a 
                    href="mailto:drnaela@alluressences.com" 
                    className="text-prism-cyan hover:underline font-medium text-lg"
                  >
                    drnaela@alluressences.com
                  </a>
                </div>
              </div>
            </div>

            {/* Response Time */}
            <div className="bg-gradient-to-br from-prism-violet/10 to-prism-magenta/10 p-8 rounded-xl border border-prism-violet/20">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-prism-violet/20 rounded-lg">
                  <Clock className="w-6 h-6 text-prism-violet" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Response Time</h3>
                  <p className="text-muted-foreground mb-3">We typically respond within</p>
                  <p className="font-medium text-lg">24-48 hours</p>
                  <p className="text-sm text-muted-foreground">(business days)</p>
                </div>
              </div>
            </div>

            {/* Business Location */}
            <div className="bg-gradient-to-br from-prism-magenta/10 to-prism-cyan/10 p-8 rounded-xl border border-prism-magenta/20">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-prism-magenta/20 rounded-lg">
                  <MapPin className="w-6 h-6 text-prism-magenta" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Business Information</h3>
                  <p className="text-muted-foreground mb-2">Allure Essences LLC</p>
                  <p className="text-muted-foreground">Registered in Wyoming, USA</p>
                  <p className="text-sm text-muted-foreground mt-2">Clinical operations: Jordan</p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="bg-gradient-to-br from-prism-cyan/10 to-prism-magenta/10 p-8 rounded-xl border border-prism-cyan/20">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-prism-cyan/20 rounded-lg">
                  <Linkedin className="w-6 h-6 text-prism-cyan" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Connect With Us</h3>
                  <div className="space-y-2">
                    <a 
                      href="https://linkedin.com/company/irisathena" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-prism-cyan hover:underline"
                    >
                      <Linkedin className="w-4 h-4" />
                      LinkedIn
                    </a>
                    <a 
                      href="https://twitter.com/irisathena" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-prism-cyan hover:underline"
                    >
                      <Twitter className="w-4 h-4" />
                      Twitter
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-3xl font-bold mb-6">What to Include in Your Inquiry</h2>
          <p>To help us respond most effectively, please include:</p>
          
          <div className="bg-muted/30 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold mt-0 mb-4">For Clinical Professionals</h3>
            <ul className="mb-0">
              <li>Your professional credentials and specialty</li>
              <li>Practice/clinic name and location</li>
              <li>What you're interested in (demo, pilot, pricing, partnership)</li>
              <li>Current tools you use for facial/smile analysis (if any)</li>
              <li>Number of consultations per month (approximate)</li>
            </ul>
          </div>

          <div className="bg-muted/30 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold mt-0 mb-4">For Clinics & Organizations</h3>
            <ul className="mb-0">
              <li>Organization name and type (clinic, medspa, dental practice, etc.)</li>
              <li>Number of practitioners who would use the platform</li>
              <li>Integration requirements (EMR/EHR, existing systems)</li>
              <li>Timeline for evaluation/implementation</li>
            </ul>
          </div>

          <div className="bg-muted/30 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold mt-0 mb-4">For Industry Partners</h3>
            <ul className="mb-0">
              <li>Company name and focus area</li>
              <li>Type of partnership you're interested in (white-label, API, integration, research)</li>
              <li>Brief description of use case</li>
              <li>Expected scale/volume</li>
            </ul>
          </div>

          <h2 className="text-3xl font-bold mb-6">Areas We Cover</h2>
          <div className="grid md:grid-cols-3 gap-4 not-prose">
            <div className="bg-muted/30 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">General Inquiries</h4>
              <p className="text-sm text-muted-foreground">Platform features, pricing, demos</p>
            </div>
            <div className="bg-muted/30 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Clinical Support</h4>
              <p className="text-sm text-muted-foreground">Methodology, evidence base, clinical use</p>
            </div>
            <div className="bg-muted/30 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Technical Questions</h4>
              <p className="text-sm text-muted-foreground">API, integration, data security</p>
            </div>
            <div className="bg-muted/30 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Partnerships</h4>
              <p className="text-sm text-muted-foreground">White-label, OEM, research collaborations</p>
            </div>
            <div className="bg-muted/30 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Media & Press</h4>
              <p className="text-sm text-muted-foreground">Interview requests, press materials</p>
            </div>
            <div className="bg-muted/30 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Education</h4>
              <p className="text-sm text-muted-foreground">Training, webinars, conferences</p>
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-br from-prism-cyan/10 via-prism-violet/10 to-prism-magenta/10 p-8 rounded-xl border border-prism-cyan/20">
            <h3 className="text-2xl font-semibold mb-4 mt-0">Book a Demo</h3>
            <p className="mb-4">
              Interested in seeing IrisAthena in action? Book a personalized demo with our clinical team 
              to explore how the platform can enhance your aesthetic consultations.
            </p>
            <a 
              href="mailto:drnaela@alluressences.com?subject=Book%20IrisAthena%20Demo&body=Hello%2C%0A%0AI%27m%20interested%20in%20booking%20a%20demo%20of%20IrisAthena.%0A%0AProfessional%20Background%3A%20%0APractice%2FClinic%3A%20%0APreferred%20Demo%20Times%3A%20%0A%0AQuestions%20I%27d%20like%20to%20discuss%3A%0A%0AThank%20you%21"
              className="inline-flex items-center gap-2 px-6 py-3 bg-prism-cyan text-white font-semibold rounded-lg hover:bg-prism-cyan/90 transition-colors"
            >
              <Mail className="w-5 h-5" />
              Request Demo
            </a>
          </div>

          <div className="mt-12 p-6 bg-muted/30 rounded-lg">
            <p className="text-sm mb-0">
              <strong>Privacy Notice:</strong> All inquiries are handled confidentially. We will never share 
              your contact information with third parties without your explicit consent. For more information, 
              see our <a href="/privacy" className="text-prism-cyan hover:underline">Privacy Policy</a>.
            </p>
          </div>

          <div className="mt-6 p-6 bg-muted/30 rounded-lg">
            <p className="text-sm mb-0">
              <strong>Note:</strong> IrisAthena is a clinical decision support tool for healthcare professionals, 
              not a diagnostic device. For full details, see our <a href="/medical-disclaimer" className="text-prism-cyan hover:underline">Medical Disclaimer</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

