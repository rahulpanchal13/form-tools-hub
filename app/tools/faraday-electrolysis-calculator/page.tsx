"use client";

import { useMemo, useState } from "react";
import { Zap } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const FARADAY = 96485;

export default function FaradayElectrolysisCalculatorPage() {
  const [molarMass, setMolarMass] = useState("63.546"); // Cu
  const [valencyN, setValencyN] = useState("2");
  const [currentA, setCurrentA] = useState("5");
  const [timeSec, setTimeSec] = useState("1930");

  const result = useMemo(() => {
    const m = Math.max(0, parseFloat(molarMass) || 0);
    const n = Math.max(1, parseInt(valencyN, 10) || 1);
    const i = Math.max(0, parseFloat(currentA) || 0);
    const t = Math.max(0, parseFloat(timeSec) || 0);

    const chargeC = i * t;
    const faradays = chargeC / FARADAY;
    const eqWeight = m / n;
    const massDeposited = faradays * eqWeight;
    const molesSubstance = faradays / n;
    const stpVolumeL = molesSubstance * 22.414;

    return {
      chargeC: chargeC.toFixed(1),
      faradays: faradays.toFixed(4),
      eqWeight: eqWeight.toFixed(3),
      massDeposited: massDeposited.toFixed(4),
      stpVolumeL: stpVolumeL.toFixed(4),
    };
  }, [molarMass, valencyN, currentA, timeSec]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Faraday&apos;s Laws of Electrolysis Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Deposited Mass (<span className="font-mono">w = (M·I·t)/(n·F)</span>), Charge in Faradays, Equivalent Weight, and STP Gas Volume.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Zap className="h-4 w-4 text-primary" />
            Electrolysis Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Molar Mass M (g/mol)</label>
              <Input type="number" step="any" min={0} value={molarMass} onChange={(e) => setMolarMass(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Valency / n-factor</label>
              <Input type="number" min={1} value={valencyN} onChange={(e) => setValencyN(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Current I (Amperes)</label>
              <Input type="number" step="any" min={0} value={currentA} onChange={(e) => setCurrentA(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Time t (Seconds)</label>
              <Input type="number" step="any" min={0} value={timeSec} onChange={(e) => setTimeSec(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Mass Deposited (w)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.massDeposited} g</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Charge (Q = I·t)</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{result.chargeC} C</div>
              <div className="text-xs text-muted-foreground">{result.faradays} F</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Equivalent Mass (M/n)</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{result.eqWeight} g/eq</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">If Gas at STP</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{result.stpVolumeL} L</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="faraday-electrolysis-calculator"
        title="How to Use the Faraday's Electrolysis Calculator"
        steps={[
          "Enter the Molar Mass (e.g. 63.546 for Cu, 107.87 for Ag) and n-factor (electrons per ion).",
          "Enter Current (Amperes) and Time (seconds; 1 min = 60 s).",
          "Read Deposited Mass (g), Charge (Coulombs & Faradays), and STP Gas Volume.",
        ]}
        faqs={[
          {
            question: "What is 1 Faraday?",
            answer: "1 Faraday equals the charge of 1 mole of electrons, approximately 96,485 C/mol (often rounded to 96,500 C).",
          },
          {
            question: "How does Faraday's Second Law work?",
            answer: "For the same charge passed, deposited masses are proportional to their Equivalent Weights (M / n).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/electrochemistry-calculator", label: "Nernst & Cell EMF Calc" },
          { href: "/tools/periodic-lookup", label: "Periodic Table Lookup (1–36)" },
          { href: "/tools/chemistry-calculator", label: "Chemistry Molarity & pH" },
        ]}
      />
    </div>
  );
}
