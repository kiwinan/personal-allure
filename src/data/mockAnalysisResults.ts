/**
 * Mock Analysis Results for Photo Analysis Demo
 * These are sample results to demonstrate the UI/UX without backend processing
 */

export interface MockAnalysisResult {
  overallScore: number;
  symmetry: {
    score: number;
    vertical: string;
    horizontal: string;
    details: string;
  };
  proportions: {
    upperThird: number;
    middleThird: number;
    lowerThird: number;
    assessment: string;
  };
  measurements: {
    facialRatio: string;
    goldenRatio: number;
    jawlineAngle: string;
    nasalAlignment: string;
  };
  dentalAnalysis?: {
    smileSymmetry: number;
    teethAlignment: string;
    gingiValHealth: string;
    recommendations: string[];
  };
  recommendations: string[];
  strengths: string[];
}

// Sample result profiles for different scenarios
export const mockResults: MockAnalysisResult[] = [
  {
    overallScore: 87,
    symmetry: {
      score: 89,
      vertical: "Excellent - Well-balanced vertical alignment",
      horizontal: "Good - Minor asymmetry in lower third (within normal range)",
      details: "Facial symmetry is within optimal aesthetic parameters. The slight deviation is common and adds natural character."
    },
    proportions: {
      upperThird: 32,
      middleThird: 35,
      lowerThird: 33,
      assessment: "Facial thirds are well-proportioned with classic aesthetic balance. Middle third shows slight elongation which enhances facial harmony."
    },
    measurements: {
      facialRatio: "1.4:1",
      goldenRatio: 82,
      jawlineAngle: "125° (Optimal: 120-130°)",
      nasalAlignment: "Centered - 0.2mm deviation"
    },
    dentalAnalysis: {
      smileSymmetry: 91,
      teethAlignment: "Excellent - Upper incisors well-aligned",
      gingiValHealth: "Healthy - Pink gingiva, good contour",
      recommendations: [
        "Consider minor teeth whitening for enhanced aesthetics",
        "Maintain current oral hygiene routine"
      ]
    },
    recommendations: [
      "Facial structure shows excellent balance and harmony",
      "Minor enhancements could optimize horizontal symmetry",
      "Consider consultation for smile optimization techniques"
    ],
    strengths: [
      "Strong vertical facial symmetry",
      "Well-proportioned facial thirds",
      "Excellent dental alignment",
      "Healthy smile characteristics"
    ]
  },
  {
    overallScore: 92,
    symmetry: {
      score: 94,
      vertical: "Excellent - Near-perfect vertical symmetry",
      horizontal: "Excellent - Balanced horizontal features",
      details: "Exceptional facial symmetry observed. Both vertical and horizontal axes show optimal balance."
    },
    proportions: {
      upperThird: 33,
      middleThird: 34,
      lowerThird: 33,
      assessment: "Ideal facial proportions matching classical aesthetic standards. Exceptionally balanced facial thirds."
    },
    measurements: {
      facialRatio: "1.38:1",
      goldenRatio: 94,
      jawlineAngle: "123° (Optimal: 120-130°)",
      nasalAlignment: "Perfect midline alignment"
    },
    dentalAnalysis: {
      smileSymmetry: 95,
      teethAlignment: "Excellent - Ideal arch form and positioning",
      gingiValHealth: "Optimal - Excellent gingival health and contour",
      recommendations: [
        "Maintain current dental care routine",
        "Regular professional cleanings recommended"
      ]
    },
    recommendations: [
      "Facial structure demonstrates excellent aesthetic harmony",
      "No significant modifications recommended",
      "Natural beauty is well-balanced and proportionate"
    ],
    strengths: [
      "Exceptional facial symmetry (top 10%)",
      "Ideal facial proportions",
      "Golden ratio compliance excellent",
      "Outstanding smile aesthetics"
    ]
  },
  {
    overallScore: 78,
    symmetry: {
      score: 75,
      vertical: "Good - Minor deviation in upper third",
      horizontal: "Moderate - Noticeable asymmetry in midface",
      details: "Moderate asymmetry detected, primarily in the midface region. This is within normal variation but could be optimized for enhanced harmony."
    },
    proportions: {
      upperThird: 36,
      middleThird: 32,
      lowerThird: 32,
      assessment: "Upper third shows slight elongation. Lower and middle thirds are well-balanced. Overall proportions are within acceptable aesthetic range."
    },
    measurements: {
      facialRatio: "1.5:1",
      goldenRatio: 74,
      jawlineAngle: "118° (Optimal: 120-130°)",
      nasalAlignment: "2.1mm left deviation"
    },
    dentalAnalysis: {
      smileSymmetry: 82,
      teethAlignment: "Good - Minor crowding in lower arch",
      gingiValHealth: "Good - Healthy tissue, slight recession noted",
      recommendations: [
        "Consider orthodontic consultation for minor alignment optimization",
        "Monitor gingival health - maintain consistent hygiene"
      ]
    },
    recommendations: [
      "Consider non-surgical facial balancing techniques",
      "Potential orthodontic treatment could enhance smile symmetry",
      "Consultation with aesthetic specialist recommended for personalized plan"
    ],
    strengths: [
      "Well-proportioned lower two-thirds",
      "Good overall facial structure",
      "Healthy dental foundation",
      "Strong jawline definition"
    ]
  }
];

// Function to get a random mock result
export const getRandomMockResult = (): MockAnalysisResult => {
  return mockResults[Math.floor(Math.random() * mockResults.length)];
};

// Function to format the result as readable text (for current component)
export const formatMockResultAsText = (result: MockAnalysisResult): string => {
  return `
## Facial Analysis Results

### Overall Assessment Score: ${result.overallScore}/100

### Facial Symmetry (${result.symmetry.score}/100)
- **Vertical Symmetry**: ${result.symmetry.vertical}
- **Horizontal Symmetry**: ${result.symmetry.horizontal}
- **Details**: ${result.symmetry.details}

### Facial Proportions
- **Upper Third**: ${result.proportions.upperThird}% (Optimal: 33%)
- **Middle Third**: ${result.proportions.middleThird}% (Optimal: 33%)
- **Lower Third**: ${result.proportions.lowerThird}% (Optimal: 33%)
- **Assessment**: ${result.proportions.assessment}

### Key Measurements
- **Facial Width-to-Height Ratio**: ${result.measurements.facialRatio} (Ideal: 1.38:1)
- **Golden Ratio Compliance**: ${result.measurements.goldenRatio}%
- **Jawline Angle**: ${result.measurements.jawlineAngle}
- **Nasal Alignment**: ${result.measurements.nasalAlignment}

${result.dentalAnalysis ? `
### Dental & Smile Analysis
- **Smile Symmetry**: ${result.dentalAnalysis.smileSymmetry}/100
- **Teeth Alignment**: ${result.dentalAnalysis.teethAlignment}
- **Gingival Health**: ${result.dentalAnalysis.gingiValHealth}

#### Dental Recommendations:
${result.dentalAnalysis.recommendations.map(rec => `- ${rec}`).join('\n')}
` : ''}

### Key Strengths
${result.strengths.map(strength => `✓ ${strength}`).join('\n')}

### Recommendations
${result.recommendations.map(rec => `• ${rec}`).join('\n')}

---
*Note: This is a demonstration analysis. For personalized assessment and treatment recommendations, please schedule a professional consultation.*
  `.trim();
};

