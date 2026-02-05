import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "./ui/button";
import { ModeToggle } from "./mode-toggle";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import ProfessionalsOptionsDialog from "./ProfessionalsOptionsDialog";
import ThreeDAnalysisDialog from "./ThreeDAnalysisDialog";

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const professionalLinks = [
    { href: "#product", label: "Product", desc: "Core analysis features." },
    { href: "#use-cases", label: "Use Cases", desc: "Clinical applications." },
    { href: "#docs", label: "Docs", desc: "Integration guides." },
  ];

  const patientLinks = [
    { href: "#find-clinic", label: "Find a Clinic", desc: "Locate certified providers." },
    { href: "#learn-more", label: "Learn More", desc: "Understanding the analysis." },
  ];

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const [professionalsOpen, setProfessionalsOpen] = useState(false);
  const [threeDOpen, setThreeDOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <nav className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#home");
              }}
              className="flex items-center gap-2"
            >
              <img
                src="/iris-symbol-glow.webp"
                alt="IrisAthena Logo - Clinical-Grade AI Facial Analysis"
                className="h-9 w-auto object-contain drop-shadow-[0_0_10px_rgba(56,189,248,0.4)]"
                width="36"
                height="36"
                loading="eager"
                fetchPriority="high"
              />
              <span className="text-2xl font-bold text-primary tracking-tight">IrisAthena</span>
            </a>

            <div className="hidden md:flex">
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent">For Professionals</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                        <li className="row-span-3">
                          <NavigationMenuLink asChild>
                            <a
                              className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md cursor-pointer hover:opacity-90 transition-opacity"
                              onClick={() => setProfessionalsOpen(true)}
                            >
                              <div className="mb-2 mt-4 text-lg font-medium">
                                Clinical Suite
                              </div>
                              <p className="text-sm leading-tight text-muted-foreground">
                                Access 3D Volumetric, Dental, and Facial Analysis tools.
                              </p>
                            </a>
                          </NavigationMenuLink>
                        </li>
                        {professionalLinks.map((link) => (
                          <li key={link.href}>
                            <NavigationMenuLink asChild>
                              <a
                                href={link.href}
                                onClick={(e) => {
                                  e.preventDefault();
                                  scrollToSection(link.href);
                                }}
                                className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                              >
                                <div className="text-sm font-medium leading-none">{link.label}</div>
                                <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                  {link.desc}
                                </p>
                              </a>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent">For Patients</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                        {patientLinks.map((link) => (
                          <li key={link.href}>
                            <NavigationMenuLink asChild>
                              <a
                                href={link.href}
                                onClick={(e) => {
                                  e.preventDefault();
                                  scrollToSection(link.href);
                                }}
                                className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                              >
                                <div className="text-sm font-medium leading-none">{link.label}</div>
                                <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                  {link.desc}
                                </p>
                              </a>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <ModeToggle />
            <Button
              className="hidden md:inline-flex"
              onClick={() => scrollToSection("#join")}
            >
              Join Waitlist
            </Button>

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle className="text-left">IrisAthena</SheetTitle>
                </SheetHeader>
                <div className="mt-8 flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <h4 className="font-medium text-primary">For Professionals</h4>
                    <a
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setProfessionalsOpen(true);
                      }}
                      className="block rounded-md px-3 py-2 text-sm font-semibold text-primary/80 hover:bg-accent hover:text-accent-foreground cursor-pointer bg-primary/5"
                    >
                      Open Clinical Suite
                    </a>
                    {professionalLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(link.href);
                        }}
                        className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                  <div className="flex flex-col gap-2">
                    <h4 className="font-medium text-primary">For Patients</h4>
                    {patientLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(link.href);
                        }}
                        className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                  <Button
                    className="w-full mt-4"
                    onClick={() => scrollToSection("#join")}
                  >
                    Join Waitlist
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </header>

      <ProfessionalsOptionsDialog
        open={professionalsOpen}
        onOpenChange={setProfessionalsOpen}
        onThreeDClick={() => setThreeDOpen(true)}
        onPhotoClick={() => {
          setProfessionalsOpen(false);
          scrollToSection("#product");
        }}
      />

      <ThreeDAnalysisDialog
        open={threeDOpen}
        onOpenChange={setThreeDOpen}
      />
    </>
  );
};

export default Navigation;
