const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Product",
      links: [
        { href: "/smile-design-ai", label: "Smile Design AI" },
        { href: "/facial-dental-midline", label: "Midline Analysis" },
        { href: "/clinical-facial-analysis", label: "Clinical Analysis" },
        { href: "/api", label: "API" },
      ],
    },
    {
      title: "Resources",
      links: [
        { href: "/about", label: "About" },
        { href: "/contact", label: "Contact" },
        { href: "/pricing", label: "Pricing" },
        { href: "/privacy", label: "Privacy Policy" },
        { href: "/terms", label: "Terms of Use" },
      ],
    },
    {
      title: "Connect",
      links: [
        { href: "https://linkedin.com", label: "LinkedIn", external: true },
        { href: "https://twitter.com", label: "Twitter", external: true },
      ],
    },
  ];

  return (
    <footer className="border-t bg-muted/30">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-lg font-bold mb-4">IrisAthena</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Clinical-grade facial and dental analysis for clinics, patients, and the industry.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-block rounded bg-muted px-2 py-1 text-xs text-muted-foreground">
                HIPAA Compliant
              </span>
              <span className="inline-block rounded bg-muted px-2 py-1 text-xs text-muted-foreground">
                GDPR Compliant
              </span>
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-lg font-bold mb-4">{section.title}</h3>
              <ul className="space-y-2 text-sm">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      {...(link.external && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} IrisAthena. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
