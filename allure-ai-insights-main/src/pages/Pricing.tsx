import React from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import CheckoutDialog from "@/components/CheckoutDialog";

const Pricing = () => {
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
                "White-label Integration",
                "Dedicated Server Instance",
                "SLA & Priority Support",
                "Custom AI Model Training",
            ],
            cta: "Contact Sales",
            popular: false,
        },
    ];

    const [checkoutOpen, setCheckoutOpen] = React.useState(false);

    return (
        <div className="min-h-screen flex flex-col">
            <Navigation />
            <main className="flex-grow py-20 bg-background">
                <div className="container px-4 md:px-6">
                    <div className="text-center mb-12 animate-fade-in-up">
                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                            Simple, Transparent Pricing
                        </h1>
                        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                            No subscriptions, no hidden fees. Pay only for what you need.
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
                        {plans.map((plan) => (
                            <div
                                key={plan.name}
                                className={`relative flex flex-col p-8 bg-card rounded-xl border shadow-sm transition-all hover:shadow-md ${plan.popular ? "border-primary ring-1 ring-primary" : "border-border"
                                    }`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full">
                                        Most Popular
                                    </div>
                                )}
                                <div className="mb-6">
                                    <h3 className="text-xl font-bold">{plan.name}</h3>
                                    <div className="mt-2 flex items-baseline gap-2">
                                        <span className="text-3xl font-bold">{plan.price}</span>
                                        {plan.originalPrice && (
                                            <span className="text-lg text-muted-foreground line-through">
                                                {plan.originalPrice}
                                            </span>
                                        )}
                                        {plan.period && (
                                            <span className="text-muted-foreground">{plan.period}</span>
                                        )}
                                    </div>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        {plan.description}
                                    </p>
                                </div>
                                <ul className="flex-1 space-y-3 mb-6">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-center gap-2 text-sm">
                                            <Check className="h-4 w-4 text-primary shrink-0" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Button
                                    className="w-full"
                                    variant={plan.popular ? "default" : "outline"}
                                    onClick={() => {
                                        if (plan.name === "Pay-As-You-Go") {
                                            setCheckoutOpen(true);
                                        } else {
                                            window.location.href = "mailto:drnaela@alluressences.com";
                                        }
                                    }}
                                >
                                    {plan.cta}
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />

            <CheckoutDialog
                open={checkoutOpen}
                onOpenChange={setCheckoutOpen}
                price="$9.99"
                productName="Complete Facial Analysis"
            />
        </div>
    );
};

export default Pricing;
