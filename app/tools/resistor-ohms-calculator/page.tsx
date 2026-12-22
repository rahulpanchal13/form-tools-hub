"use client";

import { useMemo, useState } from "react";
import { Cpu } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const DIGIT_COLORS = [
  { name: "Black", val: 0, hex: "#111827" },
  { name: "Brown", val: 1, hex: "#78350f" },
  { name: "Red", val: 2, hex: "#dc2626" },
  { name: "Orange", val: 3, hex: "#ea580c" },
  { name: "Yellow", val: 4, hex: "#eab308" },
  { name: "Green", val: 5, hex: "#16a34a" },
  { name: "Blue", val: 6, hex: "#2563eb" },
  { name: "Violet", val: 7, hex: "#7c3aed" },
  { name: "Grey", val: 8, hex: "#6b7280" },
  { name: "White", val: 9, hex: "#f9fafb" },
];

const MULTIPLIERS = [
  { name: "Black (×1 Ω)", mult: 1, hex: "#111827" },
  { name: "Brown (×10 Ω)", mult: 10, hex: "#78350f" },
  { name: "Red (×100 Ω)", mult: 100, hex: "#dc2626" },
  { name: "Orange (×1 kΩ)", mult: 1000, hex: "#ea580c" },
  { name: "Yellow (×10 kΩ)", mult: 10000, hex: "#eab308" },
  { name: "Green (×100 kΩ)", mult: 100000, hex: "#16a34a" },
  { name: "Blue (×1 MΩ)", mult: 1000000, hex: "#2563eb" },
  { name: "Gold (×0.1 Ω)", mult: 0.1, hex: "#d97706" },
];

const TOLERANCES = [
  { name: "Gold (±5%)", tol: "±5%", hex: "#d97706" },
  { name: "Silver (±10%)", tol: "±10%", hex: "#9ca3af" },
  { name: "Brown (±1%)", tol: "±1%", hex: "#78350f" },
  { name: "Red (±2%)", tol: "±2%", hex: "#dc2626" },
];

function formatOhms(ohms: number): string {
  if (ohms >= 1_000_000) return `${Number((ohms / 1_000_000).toFixed(2))} MΩ`;
  if (ohms >= 1_000) return `${Number((ohms / 1_000).toFixed(2))} kΩ`;
  return `${Number(ohms.toFixed(2))} Ω`;
}

export default function ResistorOhmsPage() {
  const [b1, setB1] = useState(4); // Yellow
  const [b2, setB2] = useState(7); // Violet
  const [multIdx, setMultIdx] = useState(2); // Red (x100) -> 4.7k
  const [tolIdx, setTolIdx] = useState(0); // Gold

  const [voltage, setVoltage] = useState("12");
  const [resistance, setResistance] = useState("4700");

  const resistanceValue = useMemo(() => {
    const base = b1 * 10 + b2;
    const m = MULTIPLIERS[multIdx]?.mult ?? 1;
    return base * m;
  }, [b1, b2, multIdx]);

  const ohmsStats = useMemo(() => {
    const v = Math.max(0, Number(voltage) || 0);
    const r = Math.max(0.001, Number(resistance) || 1);
    const currentA = v / r;
    const currentMa = currentA * 1000;
    const powerW = v * currentA;
    return { currentA, currentMa, powerW };
  }, [voltage, resistance]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          4-Band Resistor Color Code &amp; Ohm&apos;s Law Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Decode 4-band resistor colors into Ω / kΩ / MΩ and calculate Current (I)
          and Power (P) using Ohm&apos;s Law (V = I × R).
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Cpu className="h-4 w-4 text-primary" />
              4-Band Resistor Decoder
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-center gap-3 rounded-xl border border-border bg-amber-50/70 py-5 dark:bg-amber-950/20">
              <span
                className="h-10 w-4 rounded-sm border border-black/20"
                style={{ backgroundColor: DIGIT_COLORS[b1]?.hex }}
              />
              <span
                className="h-10 w-4 rounded-sm border border-black/20"
                style={{ backgroundColor: DIGIT_COLORS[b2]?.hex }}
              />
              <span
                className="h-10 w-4 rounded-sm border border-black/20"
                style={{ backgroundColor: MULTIPLIERS[multIdx]?.hex }}
              />
              <span className="w-3" />
              <span
                className="h-10 w-4 rounded-sm border border-black/20"
                style={{ backgroundColor: TOLERANCES[tolIdx]?.hex }}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Band 1 (1st Digit)</Label>
                <select
                  value={b1}
                  onChange={(e) => setB1(Number(e.target.value))}
                  className="h-9 w-full rounded-md border border-input bg-background px-2 text-xs text-foreground"
                >
                  {DIGIT_COLORS.map((c) => (
                    <option key={c.val} value={c.val}>
                      {c.name} ({c.val})
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <Label>Band 2 (2nd Digit)</Label>
                <select
                  value={b2}
                  onChange={(e) => setB2(Number(e.target.value))}
                  className="h-9 w-full rounded-md border border-input bg-background px-2 text-xs text-foreground"
                >
                  {DIGIT_COLORS.map((c) => (
                    <option key={c.val} value={c.val}>
                      {c.name} ({c.val})
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <Label>Band 3 (Multiplier)</Label>
                <select
                  value={multIdx}
                  onChange={(e) => setMultIdx(Number(e.target.value))}
                  className="h-9 w-full rounded-md border border-input bg-background px-2 text-xs text-foreground"
                >
                  {MULTIPLIERS.map((m, idx) => (
                    <option key={m.name} value={idx}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <Label>Band 4 (Tolerance)</Label>
                <select
                  value={tolIdx}
                  onChange={(e) => setTolIdx(Number(e.target.value))}
                  className="h-9 w-full rounded-md border border-input bg-background px-2 text-xs text-foreground"
                >
                  {TOLERANCES.map((t, idx) => (
                    <option key={t.name} value={idx}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-muted/40 p-3 text-center">
              <div className="text-xs text-muted-foreground">Resistance Value</div>
              <div className="mt-0.5 text-2xl font-extrabold text-primary">
                {formatOhms(resistanceValue)} {TOLERANCES[tolIdx]?.tol}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="text-base">Ohm&apos;s Law (V = I × R)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="ohm-v">Voltage (V)</Label>
                <Input
                  id="ohm-v"
                  type="number"
                  min={0}
                  value={voltage}
                  onChange={(e) => setVoltage(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ohm-r">Resistance (Ω)</Label>
                <Input
                  id="ohm-r"
                  type="number"
                  min={0.001}
                  value={resistance}
                  onChange={(e) => setResistance(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-border bg-muted/40 p-4 text-center">
                <div className="text-xs text-muted-foreground">Current (I)</div>
                <div className="mt-1 text-xl font-extrabold text-foreground">
                  {ohmsStats.currentMa >= 1000
                    ? `${ohmsStats.currentA.toFixed(3)} A`
                    : `${ohmsStats.currentMa.toFixed(2)} mA`}
                </div>
              </div>
              <div className="rounded-lg border border-border bg-muted/40 p-4 text-center">
                <div className="text-xs text-muted-foreground">Power (P = V×I)</div>
                <div className="mt-1 text-xl font-extrabold text-primary">
                  {ohmsStats.powerW.toFixed(4)} W
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="resistor-ohms-calculator"
        title="How to Decode a 4-Band Resistor & Use Ohm's Law"
        steps={[
          "Select Band 1, Band 2, Multiplier, and Tolerance colors matching your resistor.",
          "Read the decoded Resistance in Ω, kΩ, or MΩ instantly.",
          "Enter Voltage (V) and Resistance (Ω) on the right to compute Current (I) and Power (W).",
        ]}
        faqs={[
          {
            question: "How is a 4-band resistor value calculated?",
            answer:
              "Combine Band 1 and Band 2 as a 2-digit number, then multiply by Band 3 (multiplier).",
          },
          {
            question: "What is Ohm's Law?",
            answer:
              "V = I × R (Voltage = Current × Resistance), and Power P = V × I.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/unit-converter", label: "Science Unit Converter" },
          { href: "/tools/base-converter", label: "Binary / Hex Converter" },
          { href: "/tools/scientific-calculator", label: "Scientific Calculator" },
        ]}
      />
    </div>
  );
}
