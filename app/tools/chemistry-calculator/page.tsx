"use client";

import { useMemo, useState } from "react";
import { FlaskConical } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Mode = "molarity" | "dilution" | "ph";

export default function ChemistryCalculatorPage() {
  const [mode, setMode] = useState<Mode>("molarity");

  // Molarity
  const [massG, setMassG] = useState("5.844");
  const [molarMass, setMolarMass] = useState("58.44");
  const [volumeMl, setVolumeMl] = useState("500");

  // Dilution: M1V1 = M2V2
  const [m1, setM1] = useState("2");
  const [m2, setM2] = useState("0.5");
  const [v2, setV2] = useState("250");

  // pH
  const [phInput, setPhInput] = useState("3.5");

  const molarityStats = useMemo(() => {
    const g = Math.max(0, Number(massG) || 0);
    const mm = Math.max(0.001, Number(molarMass) || 1);
    const volL = Math.max(0.0001, (Number(volumeMl) || 1) / 1000);
    const moles = g / mm;
    const molarity = moles / volL;
    return { moles, molarity };
  }, [massG, molarMass, volumeMl]);

  const dilutionStats = useMemo(() => {
    const nm1 = Math.max(0.0001, Number(m1) || 1);
    const nm2 = Math.max(0, Number(m2) || 0);
    const nv2 = Math.max(0, Number(v2) || 0);
    const v1Needed = (nm2 * nv2) / nm1;
    const solventToAdd = Math.max(0, nv2 - v1Needed);
    return { v1Needed, solventToAdd };
  }, [m1, m2, v2]);

  const phStats = useMemo(() => {
    const ph = Math.min(14, Math.max(0, Number(phInput) || 0));
    const poh = 14 - ph;
    const hConc = Math.pow(10, -ph);
    const nature = ph < 6.95 ? "Acidic" : ph > 7.05 ? "Basic (Alkaline)" : "Neutral";
    return { ph, poh, hConc, nature };
  }, [phInput]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Chemistry Lab Molarity, Dilution &amp; pH Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Molarity (M), Dilution (M₁V₁ = M₂V₂), and pH / pOH values
          instantly for Chemistry &amp; Pharmacy practicals.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "molarity", label: "Molarity (M)" },
            { id: "dilution", label: "Dilution (M₁V₁ = M₂V₂)" },
            { id: "ph", label: "pH & pOH" },
          ] as const
        ).map((m) => (
          <Button
            key={m.id}
            type="button"
            size="sm"
            variant={mode === m.id ? "default" : "outline"}
            onClick={() => setMode(m.id)}
          >
            {m.label}
          </Button>
        ))}
      </div>

      {mode === "molarity" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <FlaskConical className="h-4 w-4 text-primary" />
              Molarity Calculator
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label>Solute Mass (g)</Label>
                <Input
                  type="number"
                  step="0.01"
                  min={0}
                  value={massG}
                  onChange={(e) => setMassG(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Molar Mass (g/mol)</Label>
                <Input
                  type="number"
                  step="0.01"
                  min={0.001}
                  value={molarMass}
                  onChange={(e) => setMolarMass(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Solution Volume (mL)</Label>
                <Input
                  type="number"
                  min={1}
                  value={volumeMl}
                  onChange={(e) => setVolumeMl(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-muted/40 p-4 text-center">
              <div>
                <div className="text-xs text-muted-foreground">Moles (n)</div>
                <div className="mt-1 text-2xl font-bold text-foreground">
                  {molarityStats.moles.toFixed(4)} mol
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Molarity (M)</div>
                <div className="mt-1 text-2xl font-extrabold text-primary">
                  {molarityStats.molarity.toFixed(4)} M
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {mode === "dilution" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <FlaskConical className="h-4 w-4 text-primary" />
              Solution Dilution (M₁V₁ = M₂V₂)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label>Stock Molarity M₁ (M)</Label>
                <Input
                  type="number"
                  step="0.01"
                  min={0.001}
                  value={m1}
                  onChange={(e) => setM1(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Target Molarity M₂ (M)</Label>
                <Input
                  type="number"
                  step="0.01"
                  min={0}
                  value={m2}
                  onChange={(e) => setM2(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Final Volume V₂ (mL)</Label>
                <Input
                  type="number"
                  min={0}
                  value={v2}
                  onChange={(e) => setV2(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-muted/40 p-4 text-center">
              <div>
                <div className="text-xs text-muted-foreground">
                  Stock Volume V₁ Needed
                </div>
                <div className="mt-1 text-2xl font-extrabold text-primary">
                  {dilutionStats.v1Needed.toFixed(2)} mL
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">
                  Solvent (Water) to Add
                </div>
                <div className="mt-1 text-2xl font-bold text-foreground">
                  {dilutionStats.solventToAdd.toFixed(2)} mL
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {mode === "ph" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <FlaskConical className="h-4 w-4 text-primary" />
              pH &amp; pOH Calculator
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label>pH Value (0 – 14)</Label>
              <Input
                type="number"
                step="0.1"
                min={0}
                max={14}
                value={phInput}
                onChange={(e) => setPhInput(e.target.value)}
              />
            </div>

            <div className="grid gap-3 rounded-xl border border-border bg-muted/40 p-4 text-center sm:grid-cols-3">
              <div>
                <div className="text-xs text-muted-foreground">pOH (14 − pH)</div>
                <div className="mt-1 text-2xl font-bold text-foreground">
                  {phStats.poh.toFixed(2)}
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">[H⁺] Ion Conc.</div>
                <div className="mt-1 text-lg font-bold text-primary">
                  {phStats.hConc.toExponential(2)} M
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Nature</div>
                <div className="mt-1 text-xl font-bold text-foreground">
                  {phStats.nature}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="chemistry-calculator"
        title="How to Use the Chemistry Lab Calculator"
        steps={[
          "Choose Molarity (M), Dilution (M₁V₁ = M₂V₂), or pH & pOH.",
          "Enter solute mass, molar mass, and volume in mL.",
          "Get exact moles, molarity, stock volume needed, or [H⁺] concentration instantly.",
        ]}
        faqs={[
          {
            question: "What is the dilution formula M₁V₁ = M₂V₂?",
            answer:
              "It calculates the exact volume V₁ of stock solution (M₁) required to prepare V₂ volume of a diluted solution (M₂).",
          },
          {
            question: "How is [H⁺] calculated from pH?",
            answer: "[H⁺] = 10^(-pH) in mol/L (M).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/unit-converter", label: "Science Unit Converter" },
          { href: "/tools/scientific-calculator", label: "Scientific Calculator" },
          { href: "/tools/resistor-ohms-calculator", label: "Resistor & Ohm's Law" },
        ]}
      />
    </div>
  );
}
