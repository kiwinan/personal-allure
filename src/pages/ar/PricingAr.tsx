import Layout from "@/components/Layout";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import CheckoutDialog from "@/components/CheckoutDialog";

/**
 * Arabic Pricing Page - Placeholder
 * TODO: Translate all content to Arabic
 */
const PricingAr = () => {
  const plans = [
    {
      name: "Pay-As-You-Go",
      price: "$9.99",
      originalPrice: "$17.00",
      period: "/analysis",
      description: "Special first-time offer (Save 40%)",
      features: [
        "Complete Facial Analysis Report",
        "Dental Health Assessment",
        "Real-Time Video Insights",
        "Downloadable PDF Results",
        "Secure Cloud Storage",
      ],
      cta: "Claim Offer",
      popular: true,
    },
    {
      name: "Enterprise API",
      price: "Custom",
      period: "",
      description: "High-volume API access for clinics & apps",
      features: [
        "Unlimited API Calls",
        "Custom Integration Support",
        "Priority Support",
        "SLA Guarantee",
        "Dedicated Account Manager",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ];

  return (
    <Layout>
      <div className="container max-w-6xl py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">الأسعار</h1>
          <p className="text-xl text-muted-foreground">
            اختر الخطة المناسبة لك
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl border-2 p-8 ${
                plan.popular
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                  الأكثر شعبية
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-muted-foreground mb-6">{plan.description}</p>

              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through ml-2">
                    {plan.originalPrice}
                  </span>
                )}
                <span className="text-muted-foreground">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center">
                    <Check className="h-5 w-5 text-primary mr-2" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <CheckoutDialog>
                <Button className="w-full" size="lg">
                  {plan.cta}
                </Button>
              </CheckoutDialog>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default PricingAr;

