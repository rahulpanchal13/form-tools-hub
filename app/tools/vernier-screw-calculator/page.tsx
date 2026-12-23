"use client";

import { useMemo, useState } from "react";
import { Ruler } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type Instrument = "vernier" | "screw";

export default function VernierScrewCalculatorPage() {
  const [instrument, setInstrument] = useState<Instrument>("vernier");
  const [msr, setMsr] = useState("12"); // mm
  const [coincidingDiv, setCoincidingDiv] = useState("6");
  const [leastCount, setLeastCount] = useState("0.1"); // 0.1 mm Vernier, 0.01 mm Screw
  const [zeroError, setZeroError] = useState("0");

  const switchInstrument = (next: Instrument) => {
    setInstrument(next);
    setLeastCount(next === "vernier" ? "0.1" : "0.01");
  };

  const result = useMemo(() => {
    const m = parseFloat(msr) || 0;
    const v = parseFloat(coincidingDiv) || 0;
    const lc = Math.max(0.0001, parseFloat(leastCount) || 0.1);
    const ze = parseFloat(zeroError) || 0;

    const observed = m + v * lc;
    const corrected = observed - ze;

    return {
      observedMm: observed.toFixed(3),
      correctedMm: corrected.toFixed(3),
      correctedCm: (corrected / 10).toFixed(4),
    };
  }, [msr, coincidingDiv, leastCount, zeroError]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Vernier Calipers &amp; Screw Gauge Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Observed Reading (<span className="font-mono">MSR + VSR × LC</span>) and Zero-Error Corrected Measurement for Class 11 Physics Lab practicals.
        </p>
      </div>

      <div className="flex gap-2">
        <Button type="button" variant={instrument === "vernier" ? "default" : "outline"} onClick={() => switchInstrument("vernier")}>
          Vernier Calipers (LC = 0.1 mm)
        </Button>
        <Button type="button" variant={instrument === "screw" ? "default" : "outline"} onClick={() => switchInstrument("screw")}>
          Screw Gauge (LC = 0.01 mm)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Ruler className="h-4 w-4 text-primary" />
            Scale Readings (mm)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Main Scale MSR (mm)</label>
              <Input type="number" step="any" value={msr} onChange={(e) => setMsr(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                {instrument === "vernier" ? "Vernier Div (VSR)" : "Circular Div (CSR)"}
              </label>
              <Input type="number" step="any" value={coincidingDiv} onChange={(e) => setCoincidingDiv(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Least Count LC (mm)</label>
              <Input type="number" step="any" min={0.001} value={leastCount} onChange={(e) => setLeastCount(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Zero Error (mm, ±)</label>
              <Input type="number" step="any" value={zeroError} onChange={(e) => setZeroError(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Observed Reading</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.observedMm} mm</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Corrected Reading (mm)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.correctedMm} mm</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Corrected Reading (cm)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.correctedCm} cm</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="vernier-screw-calculator"
        title="How to Calculate Vernier & Screw Gauge Readings"
        steps={[
          "Select Vernier Calipers (LC = 0.1 mm) or Screw Gauge (LC = 0.01 mm).",
          "Enter Main Scale Reading (MSR), coinciding Vernier/Circular division, and Zero Error.",
          "True Reading = Observed Reading − Zero Error (with sign).",
        ]}
        faqs={[
          { question: "How is Zero Error applied?", answer: "Positive zero error is subtracted; negative zero error is added (subtracting a negative)." },
        ]}
        relatedLinks={[
          { href: "/tools/lab-error-calculator", label: "Lab Error & Sig-Fig Calc" },
          { href: "/tools/lab-report-maker", label: "Lab Practical Report PDF" },
        ]}
      />
    </div>
  );
}
