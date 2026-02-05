import React, { useMemo, useState } from "react";
import {
  Printer,
  Download,
  Share2,
  Search,
  Info,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/**
 * =========================================================
 * A+ REPORT SHOWCASE — Metric Contract + Plausibility Gate
 * =========================================================
 * Goals:
 * - Clinician-trustworthy: unit-consistent, definition anchored, plausibility gated.
 * - Patient-readable: deviation vs significance separated; clear "what matters next".
 * - IP-safe: no raw landmark coords; no rulebook internals; generic visual aids only.
 */

type Sex = "female" | "male" | "unspecified";
type Ancestry = "caucasian" | "middle_eastern" | "east_asian" | "south_asian" | "african_descent" | "latina_latino" | "unspecified";
type AgeBand = "18-24" | "25-34" | "35-44" | "45-54" | "55-64" | "65+";

type Unit = "mm" | "deg" | "ratio" | "%";
type Reliability = "A" | "B" | "C";
type Significance = "low" | "medium" | "high";

type Deviation = "below" | "within" | "above" | "unknown";

type PlausibilityStatus = "pass" | "warn" | "fail";

type MetricDefinition = {
  id: string; // stable: "philtrum_sn_ls"
  label: string; // UI display
  unit: Unit;
  definition: string; // clinician tooltip, no coordinates
  captureSensitivity: "low" | "medium" | "high";
  plausibleMin?: number;
  plausibleMax?: number;
};

type ReferenceRange = {
  min: number;
  max: number;
  unit: Unit;
  populationLabel: string; // e.g., "Adult female, 25–34, Caucasian (literature aggregate)"
};

type MetricRecord = {
  definitionId: string;
  valueNumeric: number | null;
  valueDisplay: string; // must be unit-consistent with definition.unit
  reliability: Reliability;
  significance: Significance;
  refRange?: ReferenceRange;
  notes?: string; // e.g., artifact explanation or clinical nuance
};

type EvidenceItem = {
  claimId: string;
  claimText: string; // what is being supported
  sources: Array<{
    citation: string; // short bibliographic string; no long quotes
    url?: string; // optional
    note?: string; // how it supports (probabilistic / non-diagnostic)
  }>;
};

type ReportHeader = {
  reportId: string;
  generatedAtISO: string;
  subject: {
    sex: Sex;
    ageBand: AgeBand;
    ancestry: Ancestry;
  };
  captureQC: {
    captureGrade: "A" | "B" | "C";
    calibrationConfidencePct: number; // 0–100
    lighting: "good" | "mixed" | "poor";
    pose: "good" | "minor_off_axis" | "off_axis";
    occlusion: "none" | "minor" | "significant";
    notes: string[];
  };
  reliabilityGate: {
    level: "consultation-grade" | "procedure-grade" | "not-reliable";
    explanation: string;
  };
};

const METRIC_DEFS: Record<string, MetricDefinition> = {
  ipd: {
    id: "ipd",
    label: "Interpupillary Distance (IPD)",
    unit: "mm",
    definition: "Distance between pupil centers in frontal view.",
    captureSensitivity: "medium",
    plausibleMin: 45,
    plausibleMax: 80,
  },
  canthal_tilt_left: {
    id: "canthal_tilt_left",
    label: "Canthal Tilt (Left)",
    unit: "deg",
    definition: "Angle of lateral canthus relative to medial canthus (definition per platform).",
    captureSensitivity: "high",
    plausibleMin: -10,
    plausibleMax: 20,
  },
  canthal_tilt_right: {
    id: "canthal_tilt_right",
    label: "Canthal Tilt (Right)",
    unit: "deg",
    definition: "Angle of lateral canthus relative to medial canthus (definition per platform).",
    captureSensitivity: "high",
    plausibleMin: -10,
    plausibleMax: 20,
  },
  nasal_length: {
    id: "nasal_length",
    label: "Nasal Length",
    unit: "mm",
    definition: "Nasion to pronasale (definition must match reference range).",
    captureSensitivity: "high",
    plausibleMin: 30,
    plausibleMax: 70,
  },
  philtrum_sn_ls: {
    id: "philtrum_sn_ls",
    label: "Philtrum Length",
    unit: "mm",
    definition: "Subnasale (sn) to labiale superius (ls). Cutaneous philtrum height.",
    captureSensitivity: "high",
    plausibleMin: 6,
    plausibleMax: 25,
  },
  lip_ratio_ul_ll: {
    id: "lip_ratio_ul_ll",
    label: "Lip Ratio (Upper/Lower)",
    unit: "ratio",
    definition: "Upper lip height divided by lower lip height (unitless ratio).",
    captureSensitivity: "medium",
    plausibleMin: 0.5,
    plausibleMax: 3.0,
  },
  chin_projection: {
    id: "chin_projection",
    label: "Chin Projection",
    unit: "mm",
    definition: "Soft-tissue pogonion projection relative to facial reference (platform definition).",
    captureSensitivity: "high",
    plausibleMin: 0,
    plausibleMax: 25,
  },
  forehead_third: {
    id: "forehead_third",
    label: "Upper Third Height",
    unit: "mm",
    definition: "Trichion to glabella (or platform-defined upper-third).",
    captureSensitivity: "high",
    plausibleMin: 30,
    plausibleMax: 90,
  },
  midface_third: {
    id: "midface_third",
    label: "Middle Third Height",
    unit: "mm",
    definition: "Glabella to subnasale (or platform-defined mid-third).",
    captureSensitivity: "high",
    plausibleMin: 30,
    plausibleMax: 90,
  },
  lowerface_third: {
    id: "lowerface_third",
    label: "Lower Third Height",
    unit: "mm",
    definition: "Subnasale to menton (or platform-defined lower-third).",
    captureSensitivity: "high",
    plausibleMin: 30,
    plausibleMax: 110,
  },
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function computeDeviation(value: number | null, rr?: ReferenceRange): Deviation {
  if (value === null || !rr) return "unknown";
  if (value < rr.min) return "below";
  if (value > rr.max) return "above";
  return "within";
}

function plausibilityGate(rec: MetricRecord, def: MetricDefinition): { status: PlausibilityStatus; message?: string } {
  if (rec.valueNumeric === null) return { status: "warn", message: "Missing value." };

  const { plausibleMin, plausibleMax } = def;
  if (plausibleMin === undefined || plausibleMax === undefined) return { status: "pass" };

  if (rec.valueNumeric < plausibleMin || rec.valueNumeric > plausibleMax) {
    // outside plausible bounds → fail (artifact-likely)
    return {
      status: "fail",
      message: `Value outside plausibility bounds for this metric (${plausibleMin}–${plausibleMax} ${def.unit}). Treat as likely capture/definition artifact and repeat standardized capture.`,
    };
  }

  // near edge → warn
  const span = plausibleMax - plausibleMin;
  const margin = span * 0.05;
  if (rec.valueNumeric <= plausibleMin + margin || rec.valueNumeric >= plausibleMax - margin) {
    return { status: "warn", message: "Near plausibility edge; verify with standardized capture." };
  }
  return { status: "pass" };
}

function downgradeReliability(current: Reliability): Reliability {
  if (current === "A") return "B";
  if (current === "B") return "C";
  return "C";
}

function significanceLabel(s: Significance) {
  if (s === "high") return "High significance";
  if (s === "medium") return "Medium significance";
  return "Low significance";
}

function deviationLabel(d: Deviation) {
  if (d === "below") return "Below range";
  if (d === "above") return "Above range";
  if (d === "within") return "Within range";
  return "No range";
}

function reliabilityChip(r: Reliability) {
  if (r === "A") return { text: "A", hint: "High reliability" };
  if (r === "B") return { text: "B", hint: "Moderate reliability" };
  return { text: "C", hint: "Low reliability" };
}

function formatAncestry(a: Ancestry) {
  const map: Record<Ancestry, string> = {
    caucasian: "Caucasian",
    middle_eastern: "Middle Eastern",
    east_asian: "East Asian",
    south_asian: "South Asian",
    african_descent: "African descent",
    latina_latino: "Latina/Latino",
    unspecified: "Unspecified",
  };
  return map[a];
}

function formatSex(s: Sex) {
  if (s === "female") return "Female";
  if (s === "male") return "Male";
  return "Unspecified";
}

function devBadgeVariant(d: Deviation): "secondary" | "default" | "outline" {
  // Deviation is neutral — avoid alarm styling
  if (d === "within") return "secondary";
  if (d === "unknown") return "outline";
  return "default";
}

function sigBadgeVariant(s: Significance): "secondary" | "default" | "destructive" {
  // Significance is the only emphasis
  if (s === "low") return "secondary";
  if (s === "medium") return "default";
  return "destructive";
}

function downloadJson(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

async function shareReportLink() {
  const url = window.location.href;
  const title = "IrisAthena — Sample Clinical Report";
  try {
    // @ts-ignore
    if (navigator.share) {
      // @ts-ignore
      await navigator.share({ title, url });
      return;
    }
  } catch {
    // fall through to clipboard
  }
  try {
    await navigator.clipboard.writeText(url);
    alert("Link copied to clipboard.");
  } catch {
    prompt("Copy this link:", url);
  }
}

const HEADER: ReportHeader = {
  reportId: "SR-2026-01-30-001",
  generatedAtISO: "2026-01-30T12:00:00Z",
  subject: {
    sex: "female",
    ageBand: "25-34",
    ancestry: "caucasian",
  },
  captureQC: {
    captureGrade: "B",
    calibrationConfidencePct: 78,
    lighting: "mixed",
    pose: "minor_off_axis",
    occlusion: "minor",
    notes: [
      "Minor off-axis pose may influence profile-sensitive metrics (nose, chin projection).",
      "Mixed lighting can alter perceived shadow-based cues; interpret perceptual cues cautiously.",
      "For procedure-grade planning, repeat with standardized distance and neutral lighting.",
    ],
  },
  reliabilityGate: {
    level: "consultation-grade",
    explanation:
      "Suitable for prioritization, communication, and staged planning discussion. Not sufficient for dosing-grade decisions (exact filler volumes, surgical planning, prosthetic fabrication) without standardized capture and in-person confirmation.",
  },
};

/**
 * Sample metrics — corrected to plausible adult values + unit-consistent ranges.
 * (Your pipeline will supply real values; plausibility gate will protect output.)
 */
const SAMPLE_METRICS: MetricRecord[] = [
  {
    definitionId: "ipd",
    valueNumeric: 62.1,
    valueDisplay: "62.1 mm",
    reliability: "A",
    significance: "medium",
    refRange: { min: 54.0, max: 72.0, unit: "mm", populationLabel: "Adult female, literature aggregate" },
  },
  {
    definitionId: "canthal_tilt_left",
    valueNumeric: 2.9,
    valueDisplay: "2.9°",
    reliability: "B",
    significance: "low",
    refRange: { min: 2.0, max: 8.0, unit: "deg", populationLabel: "Adult female, literature aggregate" },
  },
  {
    definitionId: "canthal_tilt_right",
    valueNumeric: 3.8,
    valueDisplay: "3.8°",
    reliability: "B",
    significance: "low",
    refRange: { min: 2.0, max: 8.0, unit: "deg", populationLabel: "Adult female, literature aggregate" },
  },
  {
    definitionId: "nasal_length",
    valueNumeric: 46.9,
    valueDisplay: "46.9 mm",
    reliability: "B",
    significance: "medium",
    refRange: { min: 40.0, max: 55.0, unit: "mm", populationLabel: "Adult female, literature aggregate" },
  },
  {
    definitionId: "philtrum_sn_ls",
    valueNumeric: 14.6,
    valueDisplay: "14.6 mm",
    reliability: "B",
    significance: "medium",
    refRange: { min: 12.0, max: 16.0, unit: "mm", populationLabel: "Adult female, 25–34, literature aggregate" },
  },
  {
    definitionId: "lip_ratio_ul_ll",
    valueNumeric: 1.80,
    valueDisplay: "1.80",
    reliability: "B",
    significance: "low",
    refRange: { min: 1.30, max: 2.00, unit: "ratio", populationLabel: "Aesthetic proportion heuristic (ratio), not a medical norm" },
    notes: "Deviation reflects proportion relative to heuristic; interpret with goals and ethnicity context.",
  },
  {
    definitionId: "chin_projection",
    valueNumeric: 11.8,
    valueDisplay: "11.8 mm",
    reliability: "C",
    significance: "high",
    refRange: { min: 10.0, max: 16.0, unit: "mm", populationLabel: "Adult female, literature aggregate" },
    notes: "Projection metrics are profile-sensitive. This capture has minor off-axis; confirm on standardized profile.",
  },
  {
    definitionId: "forehead_third",
    valueNumeric: 42.7,
    valueDisplay: "42.7 mm",
    reliability: "C",
    significance: "high",
    refRange: { min: 50.0, max: 70.0, unit: "mm", populationLabel: "Classical thirds heuristic" },
  },
  {
    definitionId: "midface_third",
    valueNumeric: 33.7,
    valueDisplay: "33.7 mm",
    reliability: "C",
    significance: "high",
    refRange: { min: 55.0, max: 75.0, unit: "mm", populationLabel: "Classical thirds heuristic" },
  },
  {
    definitionId: "lowerface_third",
    valueNumeric: 78.5,
    valueDisplay: "78.5 mm",
    reliability: "C",
    significance: "high",
    refRange: { min: 55.0, max: 75.0, unit: "mm", populationLabel: "Classical thirds heuristic" },
    notes: "Marked lower-third dominance can be structural or capture-dependent; confirm with standardized framing.",
  },
];

const EVIDENCE: EvidenceItem[] = [
  {
    claimId: "claim_anthropometry_norms",
    claimText: "Reference ranges represent population-based anthropometric context and are non-diagnostic.",
    sources: [
      { citation: "Farkas LG. Anthropometry of the Head and Face. (Foundational reference for facial measurements).", note: "Provides measurement definitions and population variation context." },
      { citation: "Razin et al. (review) — facial anthropometry methods and variation across populations.", note: "Supports demographic dependence of norms." },
    ],
  },
  {
    claimId: "claim_canthal_tilt",
    claimText: "Periorbital metrics (including canthal relationships) are definition-dependent and capture-sensitive.",
    sources: [
      { citation: "Oculoplastic surgical references discussing canthal positioning and canthoplasty considerations.", note: "Clinical context for canthal relationships; not a universal beauty rule." },
    ],
  },
  {
    claimId: "claim_golden_ratio_limits",
    claimText: "Golden ratio / phi-based facial heuristics are aesthetic ideals and not universal clinical norms.",
    sources: [
      { citation: "Critiques of phi-mask / golden ratio reliance in facial attractiveness modelling.", note: "Supports culturally variable aesthetic interpretation." },
    ],
  },
  {
    claimId: "claim_philtrum_age",
    claimText: "Perioral measures (philtrum, lip proportions) vary with age and should be interpreted with demographic context.",
    sources: [
      { citation: "Clinical facial aging literature noting age-associated perioral changes.", note: "Supports age-band relevance." },
    ],
  },
];

function FacialThirdsBar({
  upperMm,
  midMm,
  lowerMm,
}: {
  upperMm: number;
  midMm: number;
  lowerMm: number;
}) {
  const total = Math.max(1, upperMm + midMm + lowerMm);
  const up = (upperMm / total) * 100;
  const mid = (midMm / total) * 100;
  const low = (lowerMm / total) * 100;

  // purely visual aid — no medical claim
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Facial Thirds Distribution (Visual Aid)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-sm text-muted-foreground">
          A visual representation of upper/middle/lower third contribution (capture-sensitive; confirm on standardized framing).
        </div>

        <div className="mt-4">
          <div className="h-4 w-full rounded-full bg-muted overflow-hidden" aria-label="Facial thirds bar">
            <div className="h-full bg-foreground/20" style={{ width: `${clamp(up, 0, 100)}%` }} />
            <div className="h-full bg-foreground/35" style={{ width: `${clamp(mid, 0, 100)}%` }} />
            <div className="h-full bg-foreground/50" style={{ width: `${clamp(low, 0, 100)}%` }} />
          </div>

          <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
            <div className="flex items-center justify-between rounded-md border p-2">
              <span>Upper</span>
              <span className="font-mono">{up.toFixed(1)}%</span>
            </div>
            <div className="flex items-center justify-between rounded-md border p-2">
              <span>Middle</span>
              <span className="font-mono">{mid.toFixed(1)}%</span>
            </div>
            <div className="flex items-center justify-between rounded-md border p-2">
              <span>Lower</span>
              <span className="font-mono">{low.toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function MetricHelp({ text }: { text: string }) {
  return (
    <TooltipProvider delayDuration={150}>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
            aria-label="Metric definition"
          >
            <Info className="h-4 w-4" />
          </button>
        </TooltipTrigger>
        <TooltipContent className="max-w-xs text-sm">{text}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

function ReliabilityBadge({ r }: { r: Reliability }) {
  const chip = reliabilityChip(r);
  return (
    <TooltipProvider delayDuration={150}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Badge variant="outline" className="font-mono">
            {chip.text}
          </Badge>
        </TooltipTrigger>
        <TooltipContent className="text-sm">{chip.hint}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

function PlausibilityBadge({ status, message }: { status: PlausibilityStatus; message?: string }) {
  if (status === "pass") {
    return (
      <TooltipProvider delayDuration={150}>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <CheckCircle2 className="h-4 w-4" />
              Plausible
            </span>
          </TooltipTrigger>
          <TooltipContent className="text-sm">Within plausibility bounds.</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  const icon = <AlertTriangle className="h-4 w-4" />;
  const label = status === "fail" ? "Artifact-likely" : "Verify";

  return (
    <TooltipProvider delayDuration={150}>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="inline-flex items-center gap-1 text-xs">
            {icon}
            {label}
          </span>
        </TooltipTrigger>
        <TooltipContent className="max-w-xs text-sm">{message || "Verification recommended."}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

function MetricRow({ rec }: { rec: MetricRecord }) {
  const def = METRIC_DEFS[rec.definitionId];
  const rr = rec.refRange;
  const deviation = computeDeviation(rec.valueNumeric, rr);
  const plaus = plausibilityGate(rec, def);

  // If plausibility fails, we downgrade reliability for display and adjust messaging
  const displayReliability = plaus.status === "fail" ? downgradeReliability(rec.reliability) : rec.reliability;

  return (
    <div className="rounded-lg border p-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <div className="font-medium truncate">{def.label}</div>
            <MetricHelp text={def.definition} />
          </div>
          <div className="mt-1 text-sm text-muted-foreground">
            {rr ? (
              <>
                Range: <span className="font-mono">{rr.min.toFixed(1)}–{rr.max.toFixed(1)} {rr.unit}</span>{" "}
                <span className="hidden sm:inline">•</span>{" "}
                <span className="block sm:inline">{rr.populationLabel}</span>
              </>
            ) : (
              "No reference range for this metric."
            )}
          </div>
        </div>

        <div className="text-right">
          <div className="font-mono text-base">{rec.valueDisplay}</div>
          <div className="mt-1 flex items-center justify-end gap-2">
            {/* Deviation = neutral */}
            <Badge variant={devBadgeVariant(deviation)} className="text-xs">
              {deviationLabel(deviation)}
            </Badge>
            {/* Significance = emphasis */}
            <Badge variant={sigBadgeVariant(rec.significance)} className="text-xs">
              {significanceLabel(rec.significance)}
            </Badge>
            <ReliabilityBadge r={displayReliability} />
          </div>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <PlausibilityBadge status={plaus.status} message={plaus.message} />
        <span className="text-xs text-muted-foreground">
          Capture sensitivity: <span className="font-mono">{def.captureSensitivity}</span>
        </span>
      </div>

      {rec.notes ? (
        <div className="mt-2 text-sm text-muted-foreground">
          <span className="font-medium text-foreground/80">Note:</span> {rec.notes}
        </div>
      ) : null}
    </div>
  );
}

function MeasurementsTableDesktop({ rows }: { rows: MetricRecord[] }) {
  return (
    <div className="hidden md:block overflow-x-auto">
      <table className="w-full text-sm">
        <caption className="sr-only">Facial measurement table</caption>
        <thead>
          <tr className="border-b text-left">
            <th scope="col" className="py-2 pr-3">Metric</th>
            <th scope="col" className="py-2 pr-3">Value</th>
            <th scope="col" className="py-2 pr-3">Range</th>
            <th scope="col" className="py-2 pr-3">Deviation</th>
            <th scope="col" className="py-2 pr-3">Significance</th>
            <th scope="col" className="py-2 pr-3">Reliability</th>
            <th scope="col" className="py-2 pr-3">Plausibility</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((rec) => {
            const def = METRIC_DEFS[rec.definitionId];
            const rr = rec.refRange;
            const deviation = computeDeviation(rec.valueNumeric, rr);
            const plaus = plausibilityGate(rec, def);
            const displayReliability = plaus.status === "fail" ? downgradeReliability(rec.reliability) : rec.reliability;

            return (
              <tr key={rec.definitionId} className="border-b align-top">
                <td className="py-3 pr-3">
                  <div className="flex items-start gap-2">
                    <div className="font-medium">{def.label}</div>
                    <MetricHelp text={def.definition} />
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    Sensitivity: <span className="font-mono">{def.captureSensitivity}</span>
                    {rec.notes ? (
                      <>
                        {" "}• <span className="italic">{rec.notes}</span>
                      </>
                    ) : null}
                  </div>
                </td>

                <td className="py-3 pr-3 font-mono">{rec.valueDisplay}</td>

                <td className="py-3 pr-3">
                  {rr ? (
                    <div className="space-y-1">
                      <div className="font-mono">{rr.min.toFixed(1)}–{rr.max.toFixed(1)} {rr.unit}</div>
                      <div className="text-xs text-muted-foreground">{rr.populationLabel}</div>
                    </div>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </td>

                <td className="py-3 pr-3">
                  <Badge variant={devBadgeVariant(deviation)} className="text-xs">
                    {deviationLabel(deviation)}
                  </Badge>
                </td>

                <td className="py-3 pr-3">
                  <Badge variant={sigBadgeVariant(rec.significance)} className="text-xs">
                    {significanceLabel(rec.significance)}
                  </Badge>
                </td>

                <td className="py-3 pr-3">
                  <ReliabilityBadge r={displayReliability} />
                </td>

                <td className="py-3 pr-3">
                  <PlausibilityBadge status={plaus.status} message={plaus.message} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function MeasurementsCardsMobile({ rows }: { rows: MetricRecord[] }) {
  return (
    <div className="md:hidden space-y-3">
      {rows.map((rec) => (
        <MetricRow key={rec.definitionId} rec={rec} />
      ))}
    </div>
  );
}

export default function SampleReportShowcase() {
  const [query, setQuery] = useState("");
  const [onlyOutOfRange, setOnlyOutOfRange] = useState(false);
  const [onlyMedHighSig, setOnlyMedHighSig] = useState(false);

  const metricsWithDerived = useMemo(() => {
    return SAMPLE_METRICS.map((rec) => {
      const def = METRIC_DEFS[rec.definitionId];
      const deviation = computeDeviation(rec.valueNumeric, rec.refRange);
      const plaus = plausibilityGate(rec, def);
      const displayReliability = plaus.status === "fail" ? downgradeReliability(rec.reliability) : rec.reliability;
      return { rec, def, deviation, plaus, displayReliability };
    });
  }, []);

  const filteredMetrics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return metricsWithDerived
      .filter(({ rec, def, deviation }) => {
        if (!q) return true;
        const hay = `${def.label} ${def.id} ${rec.valueDisplay} ${rec.notes || ""} ${def.definition}`.toLowerCase();
        return hay.includes(q);
      })
      .filter(({ deviation }) => {
        if (!onlyOutOfRange) return true;
        return deviation === "below" || deviation === "above";
      })
      .filter(({ rec }) => {
        if (!onlyMedHighSig) return true;
        return rec.significance === "medium" || rec.significance === "high";
      })
      .map((x) => x.rec);
  }, [metricsWithDerived, query, onlyOutOfRange, onlyMedHighSig]);

  const thirds = useMemo(() => {
    const get = (id: string) => SAMPLE_METRICS.find((m) => m.definitionId === id)?.valueNumeric ?? 0;
    return {
      upper: get("forehead_third"),
      mid: get("midface_third"),
      lower: get("lowerface_third"),
    };
  }, []);

  const actionsPayload = useMemo(() => {
    return {
      header: HEADER,
      metrics: SAMPLE_METRICS,
      evidence: EVIDENCE,
      disclaimer:
        "This report is a clinical decision support aid. It is non-diagnostic and capture-dependent. Confirm findings with standardized imaging and in-person clinical evaluation.",
    };
  }, []);

  const canthalDelta = useMemo(() => {
    const L = SAMPLE_METRICS.find((m) => m.definitionId === "canthal_tilt_left")?.valueNumeric ?? null;
    const R = SAMPLE_METRICS.find((m) => m.definitionId === "canthal_tilt_right")?.valueNumeric ?? null;
    if (L === null || R === null) return null;
    return Math.abs(R - L);
  }, []);

  return (
    <div className="space-y-4">
      {/* Header */}
      <Card>
        <CardHeader className="space-y-2">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <CardTitle className="text-lg">Sample Clinical Report</CardTitle>
              <div className="mt-1 text-sm text-muted-foreground">
                Report ID: <span className="font-mono">{HEADER.reportId}</span> • Generated:{" "}
                <span className="font-mono">{HEADER.generatedAtISO}</span>
              </div>

              <div className="mt-2 text-sm">
                <span className="font-medium">Subject:</span>{" "}
                {formatSex(HEADER.subject.sex)}, {HEADER.subject.ageBand},{" "}
                {formatAncestry(HEADER.subject.ancestry)}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.print()}
                className="no-print"
                aria-label="Print report"
              >
                <Printer className="h-4 w-4 mr-2" />
                Print
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => downloadJson(`${HEADER.reportId}.json`, actionsPayload)}
                className="no-print"
                aria-label="Download report JSON"
              >
                <Download className="h-4 w-4 mr-2" />
                Download JSON
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => void shareReportLink()}
                className="no-print"
                aria-label="Share report link"
              >
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>

          <Separator />

          {/* Capture QC + Reliability Gate */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Card className="md:col-span-2">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" />
                  Capture QC
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm space-y-2">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Capture: {HEADER.captureQC.captureGrade}</Badge>
                  <Badge variant="secondary">Calibration: {HEADER.captureQC.calibrationConfidencePct}%</Badge>
                  <Badge variant="secondary">Lighting: {HEADER.captureQC.lighting}</Badge>
                  <Badge variant="secondary">Pose: {HEADER.captureQC.pose}</Badge>
                  <Badge variant="secondary">Occlusion: {HEADER.captureQC.occlusion}</Badge>
                </div>
                <ul className="list-disc pl-5 text-muted-foreground">
                  {HEADER.captureQC.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Reliability Gate</CardTitle>
              </CardHeader>
              <CardContent className="text-sm space-y-2">
                <Badge variant="default">{HEADER.reliabilityGate.level}</Badge>
                <div className="text-muted-foreground">{HEADER.reliabilityGate.explanation}</div>
              </CardContent>
            </Card>
          </div>

          {/* Safety disclaimer */}
          <div className="rounded-lg border p-3 bg-muted/30">
            <div className="text-sm font-medium">Safety & Scope</div>
            <div className="mt-1 text-sm text-muted-foreground">
              This is a <span className="font-medium">clinical decision support</span> aid. It is{" "}
              <span className="font-medium">non-diagnostic</span> and capture-dependent. Use for prioritization and communication.
              Confirm with standardized imaging and in-person evaluation for dosing-grade or procedure planning.
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="key-findings">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="key-findings">Key Findings</TabsTrigger>
          <TabsTrigger value="measurements">Measurements</TabsTrigger>
          <TabsTrigger value="clinical-notes">Clinical Notes</TabsTrigger>
          <TabsTrigger value="evidence">Evidence</TabsTrigger>
        </TabsList>

        {/* KEY FINDINGS */}
        <TabsContent value="key-findings" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="text-base">Executive Snapshot (Surgeon Scan)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div className="rounded-md border p-2">
                    <div className="text-muted-foreground">Dominant driver</div>
                    <div className="font-medium">Lower-third weighted vertical flow</div>
                    <div className="text-muted-foreground">Confirm on standardized framing.</div>
                  </div>
                  <div className="rounded-md border p-2">
                    <div className="text-muted-foreground">Periorbital balance</div>
                    <div className="font-medium">
                      Canthal tilt asymmetry:{" "}
                      <span className="font-mono">{canthalDelta !== null ? `${canthalDelta.toFixed(1)}°` : "—"}</span>
                    </div>
                    <div className="text-muted-foreground">Small deltas often character-level unless dominant.</div>
                  </div>
                </div>

                <div className="rounded-md border p-3">
                  <div className="font-medium">High-yield zones (priority order)</div>
                  <ol className="mt-2 list-decimal pl-5 text-muted-foreground space-y-1">
                    <li>Perioral geometry — proportion refinement (consultation-grade guidance)</li>
                    <li>Midface light/support — assess structurally preserved vs under-supported</li>
                    <li>Lower-third balance — confirm mandibular/chin contribution vs capture artifact</li>
                  </ol>
                </div>

                <div className="rounded-md border p-3">
                  <div className="font-medium">Staged logic (start → confirm → step-up)</div>
                  <div className="mt-2 text-muted-foreground space-y-1">
                    <div><span className="font-medium text-foreground/80">Start:</span> low-risk, reversible adjustments; confirm patient goals.</div>
                    <div><span className="font-medium text-foreground/80">Confirm:</span> dynamic exam (rest/smile/speech), standardized imaging.</div>
                    <div><span className="font-medium text-foreground/80">Step-up:</span> only if goals unmet and reliability supports escalation.</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <FacialThirdsBar upperMm={thirds.upper} midMm={thirds.mid} lowerMm={thirds.lower} />
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Interpretation Legend</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Deviation = Below/Within/Above range (neutral)</Badge>
                <Badge variant="default">Significance = clinical relevance (emphasis)</Badge>
                <Badge variant="outline">Reliability = A/B/C (capture + model confidence)</Badge>
              </div>
              <div>
                A value can be "above range" and still be low significance depending on goals, ethnicity, and clinical context.
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* MEASUREMENTS */}
        <TabsContent value="measurements" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Measurement Explorer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex flex-col md:flex-row md:items-center gap-3">
                <div className="relative w-full md:max-w-md">
                  <Search className="h-4 w-4 absolute left-3 top-3 text-muted-foreground" />
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search (IPD, philtrum, canthal, chin...)"
                    className="pl-9"
                    aria-label="Search measurements"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <Switch checked={onlyOutOfRange} onCheckedChange={setOnlyOutOfRange} id="only-out" />
                  <label htmlFor="only-out" className="text-sm text-muted-foreground">
                    Out-of-range only
                  </label>
                </div>

                <div className="flex items-center gap-2">
                  <Switch checked={onlyMedHighSig} onCheckedChange={setOnlyMedHighSig} id="sig-filter" />
                  <label htmlFor="sig-filter" className="text-sm text-muted-foreground">
                    Medium/High significance only
                  </label>
                </div>
              </div>

              <div className="text-sm text-muted-foreground">
                Showing <span className="font-mono">{filteredMetrics.length}</span> of{" "}
                <span className="font-mono">{SAMPLE_METRICS.length}</span> metrics.
              </div>

              <MeasurementsTableDesktop rows={filteredMetrics} />
              <MeasurementsCardsMobile rows={filteredMetrics} />
            </CardContent>
          </Card>
        </TabsContent>

        {/* CLINICAL NOTES */}
        <TabsContent value="clinical-notes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Professional Interpretation (Consultation-grade)</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-4">
              <div className="rounded-md border p-3">
                <div className="font-medium text-foreground">Important scope note</div>
                <div className="mt-1">
                  This report is derived from capture-dependent analysis. It supports prioritization and communication.
                  It does not replace dynamic evaluation (rest/smile/speech), palpation, occlusion assessment, or standardized photography.
                </div>
              </div>

              <Accordion type="single" collapsible defaultValue="section-1">
                <AccordionItem value="section-1">
                  <AccordionTrigger>1) Periorbital balance</AccordionTrigger>
                  <AccordionContent>
                    Mild canthal asymmetry is frequently character-level unless it becomes a dominant driver in the patient's perception.
                    In this sample, left/right values are shown at consistent precision (1 decimal).
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="section-2">
                  <AccordionTrigger>2) Midface support and "lift impression" (perceptual cue)</AccordionTrigger>
                  <AccordionContent>
                    "Lift impression" is a perceptual cue influenced by light, contour continuity, and shadowing. It is non-diagnostic.
                    Use it to guide discussion of priorities, not to justify dosing-grade decisions.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="section-3">
                  <AccordionTrigger>3) Perioral geometry</AccordionTrigger>
                  <AccordionContent>
                    Lip proportions are goal-dependent and culturally variable. Where heuristics are used (e.g., ratios),
                    they are labeled as aesthetic heuristics rather than medical norms.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="section-4">
                  <AccordionTrigger>4) Lower-third dominance</AccordionTrigger>
                  <AccordionContent>
                    Marked lower-third dominance can reflect skeletal relationships, soft tissue distribution, or capture framing.
                    Because this capture is minor off-axis, confirm with standardized frontal and profile imaging before escalating to structural pathways.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="section-5">
                  <AccordionTrigger>5) Dentistry / occlusal correlation (separate assessment)</AccordionTrigger>
                  <AccordionContent>
                    Dental midline, incisal display, occlusal plane, and sagittal relationship (Class I/II/III) are not measured in this sample report.
                    If lower-third dominance is clinically meaningful, a dental/orthognathic evaluation is recommended as a complementary assessment.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>

        {/* EVIDENCE */}
        <TabsContent value="evidence" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Evidence Appendix (Mapped, Non-diagnostic)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <div className="rounded-md border p-3">
                <div className="font-medium text-foreground">How to read this</div>
                <div className="mt-1">
                  Evidence is attached to claims for context. It supports interpretation frameworks and population variability.
                  It does not convert this report into a diagnosis or a procedure plan.
                </div>
              </div>

              <div className="space-y-3">
                {EVIDENCE.map((e) => (
                  <div key={e.claimId} className="rounded-lg border p-3">
                    <div className="font-medium text-foreground">{e.claimText}</div>
                    <ul className="mt-2 list-disc pl-5 space-y-1">
                      {e.sources.map((s, idx) => (
                        <li key={`${e.claimId}-${idx}`}>
                          <span className="text-foreground/90">{s.citation}</span>
                          {s.note ? <span className="block text-xs">Note: {s.note}</span> : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="text-xs">
                Tip: In your production pipeline, render evidence only when relevance-gated and framed with probabilistic language templates.
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Print styles hint (minimal, safe) */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>
    </div>
  );
}
