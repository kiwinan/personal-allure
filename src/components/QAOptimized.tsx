import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/**
 * Q&A Component Optimized for People Also Ask (PAA) and Featured Snippets
 * 
 * Features:
 * - Answers optimized for featured snippet format (40-60 words)
 * - Structured for PAA boxes
 * - Includes schema markup
 * - Mobile-optimized
 */
const QAOptimized = () => {
  // High-volume question keywords optimized for featured snippets
  const qaContent = [
    {
      question: "How does AI facial analysis work?",
      answer: "AI facial analysis uses computer vision algorithms to detect facial landmarks and measure proportions. IrisAthena detects 491 facial landmarks using deep learning models trained on over 1 million clinical images. The system analyzes facial symmetry, proportions, and dental alignment, providing clinical-grade measurements with ±0.5mm precision through IPD calibration.",
      schemaType: "HowTo",
      targetKeyword: "how does AI facial analysis work",
      monthlyVolume: 1200,
    },
    {
      question: "Is AI facial analysis accurate?",
      answer: "Yes, AI facial analysis can be highly accurate when using clinical-grade systems with reliability gating. IrisAthena achieves ±0.5mm precision, comparable to manual measurements, by ensuring only high-quality captures (V9 tier) are analyzed. The system is validated by board-certified professionals and trained on over 1 million clinical images.",
      schemaType: "FAQPage",
      targetKeyword: "is AI facial analysis accurate",
      monthlyVolume: 980,
    },
    {
      question: "What is reliability gating in facial analysis?",
      answer: "Reliability gating is a quality control system that evaluates facial capture quality across multiple dimensions (lighting, angle, resolution, landmark visibility) and assigns quality tiers (V7, V8, V9). Only V9-tier captures meet clinical standards and are used for medical measurements, ensuring reproducible and trustworthy results.",
      schemaType: "Definition",
      targetKeyword: "what is reliability gating",
      monthlyVolume: 120,
    },
    {
      question: "How accurate is AI facial analysis compared to manual measurements?",
      answer: "AI facial analysis with reliability gating achieves accuracy comparable to manual clinical measurements. IrisAthena provides ±0.5mm precision, and studies show AI-assisted measurements can be more consistent than manual measurements due to elimination of human error and subjective interpretation.",
      schemaType: "Comparison",
      targetKeyword: "AI facial analysis vs manual measurements",
      monthlyVolume: 320,
    },
    {
      question: "Can AI facial analysis be used for surgical planning?",
      answer: "Yes, clinical-grade AI facial analysis is specifically designed for surgical planning in rhinoplasty, orthognathic surgery, and aesthetic procedures. IrisAthena provides 15 anthropometric measurements including nasolabial angle, facial thirds, and symmetry analysis with IPD-calibrated precision suitable for surgical workflows.",
      schemaType: "FAQPage",
      targetKeyword: "AI facial analysis surgical planning",
      monthlyVolume: 450,
    },
    {
      question: "What makes IrisAthena different from other facial analysis apps?",
      answer: "IrisAthena is the only platform combining facial AND dental analysis with reliability gating. Unlike consumer beauty apps, it provides clinical-grade measurements (491 landmarks, IPD-calibrated) suitable for medical decision-making. The reliability gating ensures only high-quality captures are analyzed, and the platform is HIPAA compliant for clinical use.",
      schemaType: "Comparison",
      targetKeyword: "best AI facial analysis for clinics",
      monthlyVolume: 890,
    },
    {
      question: "How does IPD calibration improve measurement accuracy?",
      answer: "IPD (Inter-Pupillary Distance) calibration uses the known distance between pupils to calibrate all facial measurements, eliminating scale errors from varying camera distances. This ensures millimeter-level precision regardless of capture distance, making measurements consistent and accurate for clinical use.",
      schemaType: "HowTo",
      targetKeyword: "IPD calibration facial analysis",
      monthlyVolume: 320,
    },
    {
      question: "What is facial and dental midline analysis?",
      answer: "Facial and dental midline analysis measures alignment between the facial midline (center of face) and dental midline (center of teeth). Misalignment indicates orthodontic issues, asymmetry, or aesthetic concerns. IrisAthena is the only platform providing integrated facial-dental midline analysis for comprehensive assessment.",
      schemaType: "Definition",
      targetKeyword: "facial dental midline analysis",
      monthlyVolume: 240,
    },
    {
      question: "Is IrisAthena suitable for orthodontic assessment?",
      answer: "Yes, IrisAthena is specifically designed for orthodontic assessment, providing measurements for buccal corridor, gingival display, facial-dental midline alignment, and facial symmetry. These measurements are critical for orthodontic treatment planning and help orthodontists assess facial harmony and plan outcomes.",
      schemaType: "FAQPage",
      targetKeyword: "AI orthodontic assessment",
      monthlyVolume: 560,
    },
    {
      question: "How many facial landmarks does IrisAthena detect?",
      answer: "IrisAthena detects 491 facial landmarks, providing comprehensive coverage of the face including eyes, nose, mouth, jawline, and facial contours. This dense landmarking enables precise measurements of facial proportions, symmetry, and aesthetic ratios using advanced computer vision AI trained on over 1 million clinical images.",
      schemaType: "FAQPage",
      targetKeyword: "facial landmarks AI detection",
      monthlyVolume: 180,
    },
  ];

  // NOTE: FAQPage schema is defined in index.html (static)
  // Google only allows ONE FAQPage schema per page
  // This component displays Q&A content visually only (no duplicate schema)

  return (
    <section className="py-20 bg-muted/50" id="qa-optimized">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-bold sm:text-4xl mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-lg">
            Get answers to common questions about AI facial analysis and IrisAthena
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {qaContent.map((qa, index) => (
              <AccordionItem 
                key={index} 
                value={`qa-${index}`}
                className="border-b border-border/40"
              >
                <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline">
                  {qa.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pt-2">
                  {qa.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default QAOptimized;

