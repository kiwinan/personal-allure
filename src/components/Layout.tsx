import { ReactNode } from "react";
import Navigation from "./Navigation";
import Footer from "./Footer";
import Breadcrumbs from "./Breadcrumbs";
import SkipLink from "./SkipLink";

interface LayoutProps {
  children: ReactNode;
  showBreadcrumbs?: boolean;
}

const Layout = ({ children, showBreadcrumbs = true }: LayoutProps) => {
  return (
    <div className="min-h-screen">
      <SkipLink />
      <Navigation />
      {showBreadcrumbs && <Breadcrumbs />}
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;

