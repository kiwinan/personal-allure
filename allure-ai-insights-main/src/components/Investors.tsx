

const Investors = () => {
  return (
    <section id="investors" className="py-20 bg-muted/50">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-bold sm:text-4xl">For Investors</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Join us in revolutionizing the aesthetic and dental healthcare industry with AI-powered solutions.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 mb-12">
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h3 className="text-xl font-semibold mb-4">Market Opportunity</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Global aesthetic market: $30B+</li>
              <li>• MENA market: $11.17B by 2030 (11.4% CAGR)</li>
              <li>• Growing demand for AI-powered healthcare solutions</li>
              <li>• First-mover advantage in facial/dental AI analysis</li>
            </ul>
          </div>

          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h3 className="text-xl font-semibold mb-4">Investment Highlights</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Structured reporting template</li>
              <li>• Reliability gating system</li>
              <li>• Clinician workflow support</li>
              <li>• Audit-ready outputs</li>
            </ul>
          </div>
        </div>



        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-4">
            Join the $30B Aesthetic Revolution
          </h3>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            The global dental and aesthetic market is booming, with MENA projected at $11.17B by 2030 (11.4% CAGR). Partner with IrisAthena to lead the charge.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Investors;
