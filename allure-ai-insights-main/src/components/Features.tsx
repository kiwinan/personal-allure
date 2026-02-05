import { Scan, Smile, Zap } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Scan,
      title: "Facial Analysis",
      description: "Evaluates symmetry, wrinkles, and facial thirds/fifths using 491-point landmark mapping.",
    },
    {
      icon: Smile,
      title: "Dental Analysis",
      description: "Assesses smile harmony and dental alignment for precise diagnostics.",
    },
    {
      icon: Zap,
      title: "Real-Time Insights",
      description: "Uses your phone camera for instant results, no special hardware needed.",
    },
  ];

  return (
    <section id="learn-more" className="py-20 bg-muted/50">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-bold sm:text-4xl">Why IrisAthena?</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Powered by advanced AI, our platform delivers clinically validated insights in real time.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-lg border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <feature.icon className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
