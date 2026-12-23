"use client";

import { useMemo, useState } from "react";
import { Ruler } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const PREFIXES = [
  { name: "Tera (T)", exp: 12 },
  { name: "Giga (G)", exp: 9 },
  { name: "Mega (M)", exp: 6 },
  { name: "Kilo (k)", exp: 3 },
  { name: "Base (1)", exp: 0 },
  { name: "Milli (m)", exp: -3 },
  { name: "Micro (μ)", exp: -6 },
  { name: "Nano (n)", exp: -9 },
  { name: "Pico (p)", exp: -12 },
  { name: "Femto (f)", exp: -15 },
];

const DIMENSIONS = [
  { qty: "Force (N)", dim: "[M¹ L¹ T⁻²]" },
  { qty: "Energy / Work (J)", dim: "[M¹ L² T⁻²]" },
  { qty: "Power (W)", dim: "[M¹ L² T⁻³]" },
  { qty: "Pressure / Stress (Pa)", dim: "[M¹ L⁻¹ T⁻²]" },
  { qty: "Electric Charge (C)", dim: "[A¹ T¹]" },
  { qty: "Voltage / Potential (V)", dim: "[M¹ L² T⁻³ A⁻¹]" },
  { qty: "Resistance (Ω)", dim: "[M¹ L² T⁻³ A⁻²]" },
  { qty: "Capacitance (F)", dim: "[M⁻¹ L⁻² T⁴ A²]" },
  { qty: "Magnetic Flux (Wb)", dim: "[M¹ L² T⁻² A⁻¹]" },
  { qty: "Planck's Constant (h)", dim: "[M¹ L² T⁻¹]" },
];

export default function SiPrefixDimensionCheckerPage() {
  const [valText, setValText] = useState("1");
  const [fromExp, setFromExp] = useState("0");
  const [toExp, setToExp] = useState("-6");

  const converted = useMemo(() => {
    const v = parseFloat(valText) || 0;
    const f = parseInt(fromExp, 10) || 0;
    const t = parseInt(toExp, 10) || 0;
    const res = v * Math.pow(10, f - t);
    return Number.isFinite(res) ? res.toPrecision(6).replace(/\.?0+$/, "") : "—";
  }, [valText, fromExp, toExp]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          SI Prefix Converter &amp; Dimension Checker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Convert quickly between Tera, Giga, Mega, Kilo, Milli, Micro, Nano, Pico, and Femto units, plus verify SI dimensions.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Ruler className="h-4 w-4 text-primary" />
            SI Metric Prefix Converter
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Value</label>
            <Input type="number" value={valText} onChange={(e) => setValText(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">From Prefix</label>
            <select
              value={fromExp}
              onChange={(e) => setFromExp(e.target.value)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
            >
              {PREFIXES.map((p) => (
                <option key={p.name} value={p.exp}>
                  {p.name} (10^{p.exp})
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">To Prefix</label>
            <select
              value={toExp}
              onChange={(e) => setToExp(e.target.value)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
            >
              {PREFIXES.map((p) => (
                <option key={p.name} value={p.exp}>
                  {p.name} (10^{p.exp})
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-3 rounded-xl border border-border bg-primary/10 p-4">
            <div className="text-xs text-muted-foreground">Converted Result</div>
            <div className="mt-1 font-mono text-2xl font-extrabold text-primary">{converted}</div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Common Physics SI Dimensional Formulas</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2 sm:grid-cols-2">
          {DIMENSIONS.map((d) => (
            <div
              key={d.qty}
              className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm"
            >
              <span className="font-medium text-foreground">{d.qty}</span>
              <span className="font-mono font-bold text-primary">{d.dim}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="si-prefix-dimension-checker"
        title="How to Convert SI Prefixes & Check Dimensions"
        steps={[
          "Enter the numeric value and select From and To metric prefixes (e.g., Base to Micro or Nano).",
          "Use the Dimensional Formula table to verify LHS = RHS consistency in Physics equations.",
        ]}
        faqs={[
          {
            question: "How many nanometers are in 1 millimeter?",
            answer: "1 mm (10⁻³ m) equals 1,000,000 nm (10⁶ nm).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/unit-converter", label: "General Unit Converter" },
          { href: "/tools/scientific-notation", label: "Scientific Notation & Sig Figs" },
        ]}
      />
    </div>
  );
}
