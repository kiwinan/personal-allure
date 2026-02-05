import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AnalysisFeatures from "@/components/AnalysisFeatures";
import Product from "@/components/Product";
import Features from "@/components/Features";
import UseCases from "@/components/UseCases";
import Investors from "@/components/Investors";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import WaitlistForm from "@/components/WaitlistForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <AnalysisFeatures />
        <Product />
        <Features />
        <UseCases />
        {/* <Investors /> */}
        <FAQ />
        <Contact />
        <WaitlistForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
