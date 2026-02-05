const Product = () => {
  return (
    <section id="product" className="py-20 bg-background">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-bold sm:text-4xl">Our Product</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            IrisAthena combines cutting-edge AI technology with clinical expertise to deliver precise facial and dental analysis.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-lg bg-muted/50 p-6 border">
            <h3 className="text-xl font-semibold mb-4">Core Technology</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Real-time face detection</li>
              <li>• Advanced AI analysis</li>
              <li>• 491-point facial landmark mapping</li>
              <li>• Cloud-based processing infrastructure</li>
            </ul>
          </div>

          <div className="rounded-lg bg-muted/50 p-6 border">
            <h3 className="text-xl font-semibold mb-4">Key Features</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Real-time analysis via phone camera</li>
              <li>• Comprehensive facial symmetry assessment</li>
              <li>• Dental alignment and smile analysis</li>
              <li>• Detailed clinical reports</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Product;
