import React from "react";
import { Button } from "./ui/button";
import PrismaticButton from "./PrismaticButton";
import FourLayerDiagram from "./FourLayerDiagram";
import EnhancedReportPreview from "./EnhancedReportPreview";
import ReliabilityChip from "./ReliabilityChip";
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

  const openCalendlyPopup = () => {
    // TEMPORARY: Email until Calendly is set up
    // Replace with Calendly once account created (see QUICK_CALENDLY_SETUP.md)
    window.location.href = 'mailto:hello@irisathena.co?subject=Book%20Clinic%20Demo&body=Hi%2C%20I%27d%20like%20to%20book%20a%20demo%20of%20IrisAthena.%0A%0APreferred%20times%3A%0A-%20%0A-%20%0A';
    
    // CALENDLY VERSION (uncomment when ready):
    /*
    if (window.Calendly) {
      window.Calendly.initPopupWidget({
        url: 'https://calendly.com/YOUR-USERNAME/YOUR-EVENT'  // Update this!
      });
    } else {
      window.open("https://calendly.com/YOUR-USERNAME/YOUR-EVENT", "_blank");
    }
    */
  };

  /* GENIUS OPTIMIZATION: Use ref for animation frame to prevent thrashing */
  const requestRef = React.useRef<number>();
  const [rotation, setRotation] = React.useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Cancel previous frame
    if (requestRef.current) cancelAnimationFrame(requestRef.current);

    // Schedule new frame
    requestRef.current = requestAnimationFrame(() => {
      // Calculate rotation (Sensitivity: 25 for subtle tilt)
      const rotateX = ((y - centerY) / centerY) * -5; // Inverted Y for natural tilt
      const rotateY = ((x - centerX) / centerX) * 5;
      setRotation({ x: rotateX, y: rotateY });
    });
  };

  const handleMouseLeave = () => {
    if (requestRef.current) cancelAnimationFrame(requestRef.current);
    // Smooth reset
    setRotation({ x: 0, y: 0 });
  };

  return (
    <section id="home" className="relative pt-20 pb-12 md:pt-32 md:pb-20 overflow-hidden">
      {/* Aurora Background */}
      <div className="absolute inset-0 hero-aurora -z-10" />

      {/* Beam Effect */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-br from-prism-cyan/5 via-transparent to-transparent -z-10 pointer-events-none" />

      {/* Omega Brand Symbol - Background Hologram */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[600px] md:w-[900px] h-[600px] md:h-[900px] opacity-[0.07] pointer-events-none -z-20 mix-blend-screen animate-pulse-slow overflow-hidden">
        <img 
          src="/iris-symbol-eye.webp" 
          alt="IrisAthena clinical facial analysis AI platform logo" 
          className="w-full h-full object-contain blur-2xl"
          loading="eager"
          fetchPriority="high"
        />
      </div>

      <div className="container relative z-10">
        <div className="mx-auto max-w-5xl text-center">
          <ReliabilityChip />
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl mb-6 text-foreground animate-fade-in-up drop-shadow-md">
            AI Facial & Dental Analysis<br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-cyan via-prism-violet to-prism-magenta drop-shadow-sm">
              for Aesthetic Professionals
            </span>
          </h1>

          <p className="mt-6 text-lg text-muted-foreground sm:text-xl md:text-2xl max-w-3xl mx-auto mb-8 animate-fade-in-up delay-100">
            Clinical-grade precision • Reliability gated • Trusted by 500+ clinics worldwide
          </p>

          {/* Trust Badges - SEO & Conversion Optimization */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10 mt-6 items-center px-4 animate-fade-in-up delay-150">
            <div className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg bg-muted/30 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-colors">
              <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0" />
              <span className="text-xs sm:text-sm font-medium whitespace-nowrap">HIPAA Compliant</span>
            </div>
            <div className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg bg-muted/30 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-colors">
              <Lock className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0" />
              <span className="text-xs sm:text-sm font-medium whitespace-nowrap">GDPR Compliant</span>
            </div>
            <div className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg bg-muted/30 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-colors">
              <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0" />
              <span className="text-xs sm:text-sm font-medium whitespace-nowrap">Bank-Level Security</span>
            </div>
            <div className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg bg-muted/30 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-colors">
              <Users className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0" />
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

          {/* 🎬 HERO VIDEO SECTION */}
          <div className="relative max-w-4xl mx-auto mb-16 animate-fade-in-up delay-300">
            {/* Video Container - Clean, no border */}
            <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl group">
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
                <source src="/videos/hero-demo-optimized.mp4" type="video/mp4" />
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

              {/* Duration Badge - Subtle */}
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm">
                <span className="text-white text-xs font-medium">1:35</span>
              </div>
            </div>
          </div>

          {/* 4-Layer Diagram */}
          <div className="mb-20 animate-fade-in-up delay-300">
            <FourLayerDiagram />
          </div>

          {/* Sample Clinical Report with 3D Glass Effect */}
          <div className="mb-20 animate-fade-in-up delay-400">
            <h2 className="text-3xl font-bold text-center mb-3">
              Sample Clinical Report
            </h2>
            <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
              Facial + Dental Analysis with Real-Time Landmark Detection
            </p>
            
            {/* 3D Glass Card Wrapper */}
            <div
              className="relative perspective-1000"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <div
                className="transition-transform duration-150 ease-out"
                style={{
                  transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                  transformStyle: 'preserve-3d'
                }}
              >
                {/* Enterprise Vignette: Depth behind card */}
                <div className="absolute inset-0 bg-[radial-gradient(closest-side_at_50%_55%,rgba(0,0,0,0.08),transparent_60%)] -z-10 dark:bg-none" />

                {/* Active Scanner Beam - Subtle */}
                <div className="absolute inset-0 z-20 pointer-events-none rounded-xl overflow-hidden">
                  <div className="w-full h-[2px] animate-scanline shadow-[0_0_15px_rgba(168,85,247,0.5)] opacity-60" />
                </div>

                <EnhancedReportPreview />
              </div>
            </div>
            
            {/* Trust Signal Below Card */}
            <div className="mt-6 text-center">
              <p className="text-xs text-muted-foreground flex items-center justify-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Clinical-grade precision • Facial + Dental measurements • IPD-calibrated
              </p>
            </div>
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
