import { Camera, Video, Building2, Sparkles, Zap } from "lucide-react";
import { Button } from "./ui/button";
import { useEffect, useState } from "react";
import PhotoAnalysisDialog from "./PhotoAnalysisDialog";
import VideoAnalysisDialog from "./VideoAnalysisDialog";
import ThreeDAnalysisDialog from "./ThreeDAnalysisDialog";
import ProfessionalsOptionsDialog from "./ProfessionalsOptionsDialog";

const AnalysisFeatures = () => {
  const [photoDialogOpen, setPhotoDialogOpen] = useState(false);
  const [videoDialogOpen, setVideoDialogOpen] = useState(false);
  const [threeDDialogOpen, setThreeDDialogOpen] = useState(false);
  const [professionalsMenuOpen, setProfessionalsMenuOpen] = useState(false);

  // After Tap redirects back to the landing page, Index sets this flag on successful payment.
  // We auto-open the Video Analysis dialog exactly once, then clear the flag.
  useEffect(() => {
    const maybeOpenVideo = () => {
      try {
        const shouldOpen = localStorage.getItem('open_video_analysis');
        if (shouldOpen === '1') {
          localStorage.removeItem('open_video_analysis');
          setVideoDialogOpen(true);
        }
      } catch {
        // ignore storage errors
      }
    };

    // Check once on mount (covers reload-after-redirect).
    maybeOpenVideo();

    // Also listen for same-tab payment success signal.
    const handler = () => maybeOpenVideo();
    window.addEventListener('irisathena:open_video_analysis', handler as EventListener);

    return () => {
      window.removeEventListener('irisathena:open_video_analysis', handler as EventListener);
    };
  }, []);

  const features = [
    {
      icon: Camera,
      title: "2D Photo Analysis",
      description: "Interactive demo showcasing comprehensive facial symmetry, proportions, and dental assessment capabilities.",
      action: () => setPhotoDialogOpen(true),
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      image: "/feature-scan.png",
      badge: "DEMO",
      badgeColor: "bg-blue-500",
      badgeIcon: Sparkles,
      status: "demo",
      alt: "AI Facial Analysis Interface preview showing scan points",
    },
    {
      icon: Video,
      title: "Video Analysis",
      description: "Real-time video analysis with smile dynamics tracking. Secure payment • Instant results • Clinical-grade precision.",
      action: () => setVideoDialogOpen(true),
      color: "text-green-600",
      bgColor: "bg-green-50",
      image: "/feature-video.png",
      badge: "LIVE NOW",
      badgeColor: "bg-green-500 animate-pulse",
      badgeIcon: Zap,
      status: "live",
      alt: "Video analysis dashboard tracking facial movements",
    },
    {
      icon: Building2,
      title: "For Professionals",
      description: "Complete Clinical Suite: 3D Volumetric scanning, patient records, and white-label reports.",
      action: () => setProfessionalsMenuOpen(true),
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      image: "/feature-pro.png",
      badge: "CONTACT SALES",
      badgeColor: "bg-indigo-500",
      status: "contact",
      alt: "Professional suite dashboard with 3D model and dental data",
    },
  ];

  return (
    <>
      <section className="py-20 bg-background">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold sm:text-4xl mb-4">
              AI-Powered Analysis Tools
            </h2>
            <p className="text-lg text-muted-foreground">
              Choose your analysis method and get Structured, consultation-ready reports with capture-quality tiers.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
            {features.map((feature) => {
              const BadgeIcon = feature.badgeIcon;
              return (
              <div
                key={feature.title}
                className="group relative overflow-hidden rounded-xl border bg-card p-6 shadow-sm transition-all hover:shadow-lg hover:scale-105 flex flex-col glass-engineered"
              >
                {/* Status Badge - Top Right */}
                {feature.badge && (
                  <div className={`absolute top-4 right-4 ${feature.badgeColor} text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 z-10`}>
                    {BadgeIcon && <BadgeIcon className="h-3 w-3" />}
                    {feature.badge}
                  </div>
                )}
                
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-full ${feature.bgColor} mb-6 relative self-start`}
                >
                  <feature.icon className={`h-7 w-7 ${feature.color}`} />
                </div>
                {feature.image && (
                  <div className="mb-4 rounded-lg overflow-hidden h-40 w-full bg-muted">
                    <img
                      src={feature.image}
                      alt={feature.alt || feature.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                )}
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground mb-6 flex-grow">
                  {feature.description}
                </p>
                <Button
                  onClick={feature.action}
                  className="w-full mt-auto"
                >
                  {feature.status === 'live' ? 'Try Now • $20' : feature.status === 'demo' ? 'View Demo' : 'Learn More'}
                </Button>
              </div>
            );
            })}
          </div>
        </div>
      </section>

      <PhotoAnalysisDialog
        open={photoDialogOpen}
        onOpenChange={setPhotoDialogOpen}
      />
      <VideoAnalysisDialog
        open={videoDialogOpen}
        onOpenChange={setVideoDialogOpen}
      />
      <ThreeDAnalysisDialog
        open={threeDDialogOpen}
        onOpenChange={setThreeDDialogOpen}
      />
      <ProfessionalsOptionsDialog
        open={professionalsMenuOpen}
        onOpenChange={setProfessionalsMenuOpen}
        onThreeDClick={() => setThreeDDialogOpen(true)}
        onPhotoClick={() => setPhotoDialogOpen(true)}
      />
    </>
  );
};

export default AnalysisFeatures;
