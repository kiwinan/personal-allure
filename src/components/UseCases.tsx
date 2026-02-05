import { Building2, User, TrendingUp } from "lucide-react";

const UseCases = () => {
  const useCases = [
    {
      icon: Building2,
      title: "For Clinics",
      description: "Enhance patient consultations with objective analysis, improve treatment planning, and increase patient trust with data-driven insights.",
    },
    {
      icon: User,
      title: "For Patients",
      description: "Understand your facial features, track treatment progress, and make informed decisions about aesthetic procedures.",
    },
    {
      icon: TrendingUp,
      title: "For Investors",
      description: "Partner with a cutting-edge AI platform in the rapidly growing $30B aesthetic and dental market.",
    },
  ];

  return (
    <section id="use-cases" className="py-20 bg-background">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-bold sm:text-4xl">Use Cases</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            IrisAthena serves multiple stakeholders in the aesthetic and dental healthcare ecosystem.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {useCases.map((useCase) => (
            <div
              key={useCase.title}
              className="rounded-lg bg-accent/50 p-6 border"
            >
              <useCase.icon className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">{useCase.title}</h3>
              <p className="text-muted-foreground">{useCase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
