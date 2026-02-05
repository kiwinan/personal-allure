const SocialProof = () => {
  return (
    <section className="py-12 bg-muted/50">
      <div className="container">
        <h3 className="text-2xl font-bold text-center mb-4">
          Trusted by Clinics Worldwide
        </h3>
        <p className="text-center text-muted-foreground mb-8">
          Over 10,000 faces analyzed | Rated 4.8/5 by 500+ users
        </p>

        <div className="flex flex-wrap justify-center gap-8 mb-8">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex h-16 w-32 items-center justify-center rounded-lg border bg-card"
            >
              <span className="text-xs text-muted-foreground">Clinic Logo {i}</span>
            </div>
          ))}
        </div>

        <blockquote className="mx-auto max-w-2xl text-center italic text-muted-foreground">
          "IrisAthena increased patient trust by 30% with structured clinical reports."
          <footer className="mt-2 text-sm font-medium text-foreground">
            — Dr. A. Khan, Clinic Owner
          </footer>
        </blockquote>
      </div>
    </section>
  );
};

export default SocialProof;
