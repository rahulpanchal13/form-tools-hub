"use client";

import { useMemo, useState } from "react";
import { Divide } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function PartialFractionsCalculatorPage() {
  // (px + q) / ((x - a)(x - b)) = A/(x - a) + B/(x - b)
  const [pVal, setPVal] = useState("5");
  const [qVal, setQVal] = useState("1");
  const [aVal, setAVal] = useState("2");
  const [bVal, setBVal] = useState("-1");

  const res = useMemo(() => {
    const p = parseFloat(pVal) || 0;
    const q = parseFloat(qVal) || 0;
    const a = parseFloat(aVal) || 0;
    const b = parseFloat(bVal) || 0;

    if (Math.abs(a - b) < 1e-9) {
      return { valid: false, capA: "—", capB: "—", msg: "Roots a and b must be distinct." };
    }
    const capA = (p * a + q) / (a - b);
    const capB = (p * b + q) / (b - a);

    return {
      valid: true,
      capA: capA.toFixed(4).replace(/\.?0+$/, ""),
      capB: capB.toFixed(4).replace(/\.?0+$/, ""),
      msg: `(${capA.toFixed(3)}) / (x − ${a})  +  (${capB.toFixed(3)}) / (x − ${b})`,
    };
  }, [pVal, qVal, aVal, bVal]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Partial Fractions (2 Linear Factors) Decomposer
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Decompose <span className="font-mono">(px + q) / [(x − a)(x − b)]</span> into <span className="font-mono">A/(x − a) + B/(x − b)</span>.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Divide className="h-4 w-4 text-primary" />
            Numerator &amp; Distinct Roots
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-4">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">p (in px + q)</label>
            <Input type="number" value={pVal} onChange={(e) => setPVal(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">q (constant)</label>
            <Input type="number" value={qVal} onChange={(e) => setQVal(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Root a (x − a)</label>
            <Input type="number" value={aVal} onChange={(e) => setAVal(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Root b (x − b)</label>
            <Input type="number" value={bVal} onChange={(e) => setBVal(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="rounded-xl border border-border bg-primary/10 p-5">
        <div className="text-xs text-muted-foreground">Decomposed Form</div>
        <div className="mt-1 font-mono text-xl font-extrabold text-primary">{res.msg}</div>
        {res.valid && (
          <div className="mt-2 text-xs text-muted-foreground">
            A = {res.capA} | B = {res.capB}
          </div>
        )}
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="partial-fractions-calculator"
        title="How Heaviside Cover-Up Finds Partial Fractions"
        steps={[
          "Enter numerator coefficients p, q and distinct denominator roots a, b.",
          "A = (pa + q) / (a − b) and B = (pb + q) / (b − a).",
        ]}
        faqs={[
          {
            question: "Where are partial fractions used most?",
            answer: "In Calculus integration of rational functions and Inverse Laplace Transforms.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/equation-solver", label: "Quadratic & Linear Equation Solver" },
          { href: "/tools/numerical-integration-calculator", label: "Trapezoidal & Simpson's 1/3 Rule" },
        ]}
      />
    </div>
  );
}
