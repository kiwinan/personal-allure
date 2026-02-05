import { Mail } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background relative">
      <div id="find-clinic" className="absolute top-0" />
      <div className="container">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-bold sm:text-4xl">Get in Touch</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Have questions? We'd love to hear from you. Reach out to our team.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 mx-auto max-w-4xl">
          <div className="rounded-lg bg-muted/50 p-6 border">
            <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li>
                <strong className="text-foreground">Email:</strong>
                <br />
                <a
                  href="mailto:contact@irisathena.ai"
                  className="text-primary hover:underline inline-flex items-center gap-1"
                >
                  <Mail className="h-4 w-4" />
                  contact@irisathena.ai
                </a>
              </li>
              <li>
                <strong className="text-foreground">Business Inquiries:</strong>
                <br />
                <a
                  href="mailto:business@irisathena.ai"
                  className="text-primary hover:underline inline-flex items-center gap-1"
                >
                  <Mail className="h-4 w-4" />
                  business@irisathena.ai
                </a>
              </li>
              <li>
                <strong className="text-foreground">Support:</strong>
                <br />
                <a
                  href="mailto:support@irisathena.ai"
                  className="text-primary hover:underline inline-flex items-center gap-1"
                >
                  <Mail className="h-4 w-4" />
                  support@irisathena.ai
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-lg bg-muted/50 p-6 border">
            <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
