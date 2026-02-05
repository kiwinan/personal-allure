import { Shield, Lock, FileText, Eye } from "lucide-react";

const GovernanceSection = () => {
    const cards = [
        {
            icon: Shield,
            title: "Reliability Tiers",
            desc: "Every output is graded (A/B/C) based on capture quality, preventing clinical overreach from poor data.",
        },
        {
            icon: FileText,
            title: "Patient-Safe Language",
            desc: "Reports use non-alarmist, descriptive framing suitable for direct patient viewing.",
        },
        {
            icon: Eye,
            title: "Audit-Ready Outputs",
            desc: "Deterministic findings with clear sourcing—no 'black box' hallucinations.",
        },
        {
            icon: Lock,
            title: "Privacy Posture",
            desc: "Zero-retention options available. We process, report, and purge.",
        },
    ];

    return (
        <section className="py-24 bg-background border-t">
            <div className="container">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold mb-4">Governance, Safety, & Scope</h2>
                    <p className="text-muted-foreground text-lg">
                        Built for the enterprise, reliability-gated for the clinic.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {cards.map((card) => (
                        <div key={card.title} className="p-6 rounded-lg border bg-card/50 hover:bg-card transition-colors">
                            <card.icon className="w-8 h-8 text-primary mb-4" />
                            <h3 className="font-semibold mb-2">{card.title}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                {card.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GovernanceSection;
