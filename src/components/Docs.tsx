import { Book, Code, Package } from "lucide-react";

const Docs = () => {
  const docs = [
    {
      icon: Book,
      title: "API Documentation",
      description: "Complete API reference for developers integrating IrisAthena into their applications.",
      link: "#",
    },
    {
      icon: Code,
      title: "Integration Guide",
      description: "Step-by-step guides for integrating IrisAthena with your clinic management system.",
      link: "#",
    },
    {
      icon: Package,
      title: "SDK & Libraries",
      description: "Download SDKs and libraries for popular programming languages and platforms.",
      link: "#",
    },
  ];

  return (
    <section id="docs" className="py-20 bg-muted/50">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-bold sm:text-4xl">Documentation</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Access our comprehensive documentation to integrate and use IrisAthena effectively.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {docs.map((doc) => (
            <div
              key={doc.title}
              className="group rounded-lg border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <doc.icon className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">{doc.title}</h3>
              <p className="text-muted-foreground mb-4">{doc.description}</p>
              <a
                href={doc.link}
                className="text-primary hover:underline font-medium inline-flex items-center"
              >
                Learn More →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Docs;
