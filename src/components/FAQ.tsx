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
      answer: "IrisAthena uses advanced computer vision AI to analyze facial and dental features in real-time through your smartphone camera. Our system detects 491 facial landmarks and provides reliability-gated measurements that meet clinical-grade standards, ensuring only high-quality data is used for analysis. The platform generates structured reports suitable for both patient education and clinical decision-making.",
    },
    {
      question: "Is AI facial analysis accurate?",
      answer: "IrisAthena achieves clinical-grade accuracy through reliability gating, which ensures only high-quality captures are analyzed. Our AI is trained on over 1 million clinical images and validated by board-certified aesthetic medicine professionals. The system provides anthropometric measurement precision suitable for medical consultation and treatment planning, with accuracy comparable to manual clinical measurements.",
    },
    {
      question: "What devices are supported?",
      answer: "IrisAthena works on any modern smartphone with a camera - both iOS and Android devices are fully supported. No special hardware or 3D scanners are required. The platform is web-based and runs directly in your mobile browser for maximum accessibility. Minimum requirements: iOS 13+ or Android 8+, camera with at least 8MP resolution.",
    },
    {
      question: "Is my data secure and HIPAA compliant?",
      answer: "Absolutely. IrisAthena uses bank-level AES-256 encryption and is fully HIPAA and GDPR compliant. All patient photos are stored in secure cloud infrastructure with strict access controls. Your data is never shared with third parties without explicit consent, and you maintain full ownership of all analysis results. We undergo regular third-party security audits and maintain SOC 2 Type II certification.",
    },
    {
      question: "Can I integrate IrisAthena with my clinic system?",
      answer: "Yes, IrisAthena provides comprehensive RESTful APIs and SDKs for seamless integration with clinic management systems, EMR/EHR platforms, and custom applications. Our technical documentation includes detailed integration guides with code examples in multiple languages. Our support team provides hands-on implementation assistance, and we offer custom integration services for complex requirements.",
    },
    {
      question: "What is reliability gating in facial analysis?",
      answer: "Reliability gating is IrisAthena's proprietary quality control system that ensures only high-quality facial captures are used for clinical measurements. The system evaluates capture quality across multiple dimensions (lighting, angle, resolution, landmark visibility) and assigns a reliability tier (V7, V8, or V9). This prevents misleading data from poor-quality images and ensures reproducible, trustworthy results for medical decision-making.",
    },
    {
      question: "How accurate is AI facial analysis compared to manual measurements?",
      answer: "IrisAthena's AI facial analysis achieves ±0.5mm precision, which is comparable to manual clinical measurements. The reliability gating system ensures only V9-tier (highest quality) captures are analyzed, maintaining clinical accuracy. Studies show that AI-assisted measurements can be more consistent than manual measurements due to elimination of human error and subjective interpretation.",
    },
    {
      question: "Can AI facial analysis be used for surgical planning?",
      answer: "Yes, IrisAthena is specifically designed for surgical planning in rhinoplasty, orthognathic surgery, and aesthetic procedures. The platform provides 15 anthropometric measurements including nasolabial angle, facial thirds, and symmetry analysis. The IPD-calibrated precision ensures measurements are suitable for surgical planning, and the structured reports can be integrated into surgical planning workflows.",
    },
    {
      question: "What makes IrisAthena different from other facial analysis apps?",
      answer: "IrisAthena is the only platform that combines facial AND dental analysis with reliability gating. Unlike consumer beauty apps, it provides clinical-grade measurements (491 landmarks, IPD-calibrated) suitable for medical decision-making. The reliability gating ensures only high-quality captures are analyzed, and the platform is HIPAA compliant, making it suitable for clinical use. Additionally, it's the only platform offering integrated facial-dental midline analysis.",
    },
    {
      question: "How does IPD calibration improve measurement accuracy?",
      answer: "IPD (Inter-Pupillary Distance) calibration uses the known distance between a person's pupils to calibrate all other facial measurements. This eliminates scale errors from varying camera distances and ensures millimeter-level precision. Without IPD calibration, measurements can vary significantly based on how far the camera is from the face. IrisAthena's IPD calibration ensures consistent, accurate measurements regardless of capture distance.",
    },
    {
      question: "What is facial and dental midline analysis?",
      answer: "Facial and dental midline analysis measures the alignment between the facial midline (center of face) and dental midline (center of teeth). Misalignment can indicate orthodontic issues, asymmetry, or aesthetic concerns. IrisAthena is the only platform that provides integrated facial-dental midline analysis, helping orthodontists and aesthetic dentists assess overall facial harmony and plan treatments accordingly.",
    },
    {
      question: "Is IrisAthena suitable for orthodontic assessment?",
      answer: "Yes, IrisAthena is specifically designed for orthodontic assessment. It provides measurements for buccal corridor, gingival display, facial-dental midline alignment, and facial symmetry - all critical for orthodontic treatment planning. The platform helps orthodontists assess facial harmony, plan treatment outcomes, and communicate with patients using visual reports.",
    },
    {
      question: "How many facial landmarks does IrisAthena detect?",
      answer: "IrisAthena detects 491 facial landmarks, providing comprehensive coverage of the face including eyes, nose, mouth, jawline, and facial contours. This dense landmarking enables precise measurements of facial proportions, symmetry, and aesthetic ratios. The landmark detection is powered by advanced computer vision AI trained on over 1 million clinical images.",
    },
    {
      question: "Can I use IrisAthena for smile design planning?",
      answer: "Yes, IrisAthena is ideal for smile design planning. It provides measurements for gingival display, buccal corridor, smile width, and dental midline alignment. The platform helps aesthetic dentists assess current smile aesthetics, plan smile makeovers, and visualize treatment outcomes. The integrated facial analysis ensures smile design harmonizes with overall facial aesthetics.",
    },
    {
      question: "What is the difference between V7, V8, and V9 reliability tiers?",
      answer: "IrisAthena's reliability gating assigns three quality tiers: V7 (acceptable), V8 (good), and V9 (excellent). V9-tier captures meet the highest clinical standards with optimal lighting, pose angle, and landmark visibility. Only V9-tier captures are used for clinical measurements to ensure accuracy. V7 and V8 tiers may be used for patient education but not for clinical decision-making.",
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
