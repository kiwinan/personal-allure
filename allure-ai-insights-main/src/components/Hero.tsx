import { Button } from "./ui/button";
import PrismaticButton from "./PrismaticButton";
import FourLayerDiagram from "./FourLayerDiagram";
import EnhancedReportPreview from "./EnhancedReportPreview";
import { Shield, Lock, CheckCircle, Users, Play, Pause } from "lucide-react";
import { useState, useRef } from "react";

const Hero = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="home" className="relative pt-20 pb-12 md:pt-32 md:pb-20 overflow-hidden">
      {/* Aurora Background */}
      <div className="absolute inset-0 hero-aurora -z-10" />

      {/* Beam Effect */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-br from-prism-cyan/5 via-transparent to-transparent -z-10 pointer-events-none" />

      <div className="container relative z-10">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl mb-6 text-foreground animate-fade-in-up">
            Clinical-Grade AI Facial Analysis with Reliability Gating<br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-cyan via-prism-violet to-prism-magenta">
              for Aesthetic Medicine Professionals
            </span>
          </h1>

          <p className="mt-6 text-lg text-muted-foreground sm:text-xl md:text-2xl max-w-3xl mx-auto mb-8 animate-fade-in-up delay-100">
            Structured reports with capture-quality tiers—clear for patients, detailed for clinicians.
          </p>

          {/* Trust Badges - SEO & Conversion Optimization */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10 mt-6 items-center px-4 animate-fade-in-up delay-150">
            <div className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 hover:border-primary/50 transition-colors">
              <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-prism-cyan shrink-0" />
              <span className="text-xs sm:text-sm font-medium whitespace-nowrap">HIPAA Compliant</span>
            </div>
            <div className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 hover:border-primary/50 transition-colors">
              <Lock className="h-4 w-4 sm:h-5 sm:w-5 text-prism-cyan shrink-0" />
              <span className="text-xs sm:text-sm font-medium whitespace-nowrap">GDPR Compliant</span>
            </div>
            <div className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 hover:border-primary/50 transition-colors">
              <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-prism-cyan shrink-0" />
              <span className="text-xs sm:text-sm font-medium whitespace-nowrap">Bank-Level Security</span>
            </div>
            <div className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 hover:border-primary/50 transition-colors">
              <Users className="h-4 w-4 sm:h-5 sm:w-5 text-prism-cyan shrink-0" />
              <span className="text-xs sm:text-sm font-medium whitespace-nowrap">500+ Clinics Worldwide</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8 animate-fade-in-up delay-200">
            <PrismaticButton
              size="lg"
              onClick={() => window.open("https://calendly.com/irisathena/demo", "_blank")}
              className="text-base px-8"
            >
              Book Clinic Demo
            </PrismaticButton>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("#product")}
              className="text-base px-8 bg-white/50 backdrop-blur-sm hover:bg-white/80"
            >
              View Sample Report
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="flex flex-col items-center mb-12 animate-fade-in-up delay-250">
            <p className="text-sm text-muted-foreground mb-2">See IrisAthena in action</p>
            <svg
              className="w-6 h-6 text-prism-cyan animate-bounce"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </div>

          {/* 🎬 HERO VIDEO SECTION */}
          <div className="relative max-w-4xl mx-auto mb-16 animate-fade-in-up delay-300">
            {/* Video Container */}
            <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/20 bg-black/20 backdrop-blur-sm group">
              {/* Video Element */}
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                poster="/videos/hero-demo-poster.jpg"
                playsInline
                preload="metadata"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
              >
                {/* Multiple sources for browser compatibility */}
                <source src="/videos/hero-demo-optimized.mp4" type="video/mp4" />
                {/* Fallback */}
                Your browser does not support the video tag.
              </video>

              {/* Play/Pause Overlay Button */}
              <button
                onClick={togglePlay}
                className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                  isPlaying ? 'bg-transparent opacity-0 group-hover:opacity-100 group-hover:bg-black/20' : 'bg-black/30 opacity-100'
                }`}
                aria-label={isPlaying ? "Pause video" : "Play video"}
              >
                <div className="w-20 h-20 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
                  {isPlaying ? (
                    <Pause className="h-10 w-10 text-prism-cyan ml-0" />
                  ) : (
                    <Play className="h-10 w-10 text-prism-cyan ml-1" />
                  )}
                </div>
              </button>

              {/* Video Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white text-sm sm:text-base font-medium text-center">
                  See IrisAthena in Action: Clinical-Grade AI Facial Analysis
                </p>
              </div>

              {/* Duration Badge */}
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-sm border border-white/20">
                <span className="text-white text-xs font-medium">1:35</span>
              </div>
            </div>

            {/* Below Video: Key Takeaways */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-prism-cyan/10 flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-prism-cyan" />
                </div>
                <p className="text-sm font-medium">491 Facial Landmarks</p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-prism-violet/10 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-prism-violet" />
                </div>
                <p className="text-sm font-medium">Reliability Gating</p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-prism-magenta/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-prism-magenta" />
                </div>
                <p className="text-sm font-medium">HIPAA Compliant</p>
              </div>
            </div>
          </div>

          {/* 4-Layer Diagram */}
          <div className="mb-20 animate-fade-in-up delay-300">
            <FourLayerDiagram />
          </div>

          {/* Enhanced Report Preview */}
          <div className="relative animate-fade-in-up delay-500">
            <div className="absolute -inset-4 bg-gradient-to-r from-prism-cyan/20 via-prism-violet/20 to-prism-magenta/20 blur-3xl -z-10 opacity-50 rounded-full" />
            <EnhancedReportPreview />
          </div>

          {/* Post-Report CTA Section */}
          <div className="mt-16 text-center animate-fade-in-up delay-600">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-foreground">
              Ready to Transform Your Aesthetic Practice?
            </h3>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Join 500+ clinics worldwide using IrisAthena for clinical-grade facial analysis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <PrismaticButton
                size="lg"
                onClick={() => window.open("https://calendly.com/irisathena/demo", "_blank")}
                className="text-base px-8"
              >
                Schedule Your Demo Now
              </PrismaticButton>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("#pricing")}
                className="text-base px-8 bg-white/50 backdrop-blur-sm hover:bg-white/80"
              >
                View Pricing Plans
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
