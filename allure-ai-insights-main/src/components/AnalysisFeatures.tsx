import { Camera, Video, Building2 } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import PhotoAnalysisDialog from "./PhotoAnalysisDialog";
import VideoAnalysisDialog from "./VideoAnalysisDialog";
import ThreeDAnalysisDialog from "./ThreeDAnalysisDialog";
import ProfessionalsOptionsDialog from "./ProfessionalsOptionsDialog";

const AnalysisFeatures = () => {
  const [photoDialogOpen, setPhotoDialogOpen] = useState(false);
  const [videoDialogOpen, setVideoDialogOpen] = useState(false);
  const [threeDDialogOpen, setThreeDDialogOpen] = useState(false);
  const [professionalsMenuOpen, setProfessionalsMenuOpen] = useState(false);

  const features = [
    {
      icon: Camera,
      title: "Facial Analysis",
      description: "Upload a photo for instant facial symmetry and dental analysis with AI-powered insights.",
      action: () => setPhotoDialogOpen(true),
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      image: "/feature-scan.png",
      badge: "Free Trial",
    },
    {
      icon: Video,
      title: "Real-Time Insights",
      description: "Upload video to analyze facial expressions, movements, and smile dynamics in real-time.",
      action: () => setVideoDialogOpen(true),
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      image: "/feature-video.png",
      badge: "Pro",
    },
    {
      icon: Building2,
      title: "For Professionals",
      description: "Advanced diagnostic suite including 3D scanning, dental analysis, and detailed patient reports.",
      action: () => setProfessionalsMenuOpen(true),
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      image: "/feature-pro.png",
      badge: "Clinic",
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
              Choose your analysis method and get instant, clinically validated insights.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group relative overflow-hidden rounded-xl border bg-card p-6 shadow-sm transition-all hover:shadow-lg hover:scale-105 flex flex-col"
              >
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-full ${feature.bgColor} mb-6 relative self-start`}
                >
                  <feature.icon className={`h-7 w-7 ${feature.color}`} />
                  {feature.badge && (
                    <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                      {feature.badge}
                    </span>
                  )}
                </div>
                {feature.image && (
                  <div className="mb-4 rounded-lg overflow-hidden h-40 w-full bg-muted">
                    <img
                      src={feature.image}
                      alt={feature.title}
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
                  size="sm"
                >
                  Start Analysis
                </Button>
              </div>
            ))}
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
