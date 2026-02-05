import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "How does IrisAthena work?",
      answer: "IrisAthena uses your phone camera and AI to analyze facial and dental features in real time, providing actionable insights.",
    },
    {
      question: "Is it accurate?",
      answer: "Yes, our AI is trained on over 1 million clinical images and validated by board-certified professionals.",
    },
    {
      question: "What devices are supported?",
      answer: "IrisAthena works on any modern smartphone with a camera - iOS and Android devices are fully supported.",
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We use bank-level encryption and are fully HIPAA/GDPR compliant. Your photos are never shared without consent.",
    },
    {
      question: "Can I integrate IrisAthena with my clinic's system?",
      answer: "Yes, we provide comprehensive APIs and SDKs for integration with clinic management systems. Check our documentation for details.",
    },
  ];

  return (
    <section className="py-20 bg-muted/50">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-bold sm:text-4xl">Frequently Asked Questions</h2>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
