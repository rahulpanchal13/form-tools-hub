"use client";

import { useMemo, useState } from "react";
import { Grid } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function EigenvalueMatrixCalculatorPage() {
  const [a, setA] = useState("4");
  const [b, setB] = useState("1");
  const [c, setC] = useState("2");
  const [d, setD] = useState("3");

  const result = useMemo(() => {
    const va = parseFloat(a) || 0;
    const vb = parseFloat(b) || 0;
    const vc = parseFloat(c) || 0;
    const vd = parseFloat(d) || 0;

    const trace = va + vd;
    const det = va * vd - vb * vc;
    const disc = trace * trace - 4 * det;

    let eig1 = "";
    let eig2 = "";
    if (disc >= 0) {
      const s = Math.sqrt(disc);
      eig1 = ((trace + s) / 2).toFixed(4);
      eig2 = ((trace - s) / 2).toFixed(4);
    } else {
      const real = (trace / 2).toFixed(3);
      const imag = (Math.sqrt(-disc) / 2).toFixed(3);
      eig1 = `${real} + ${imag}i`;
      eig2 = `${real} − ${imag}i`;
    }

    return {
      trace: trace.toFixed(2),
      det: det.toFixed(2),
      charEq: `λ² − (${trace})λ + (${det}) = 0`,
      eig1,
      eig2,
    };
  }, [a, b, c, d]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          2×2 Matrix Eigenvalues &amp; Characteristic Equation
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Find Trace, Determinant, Characteristic Equation, and Eigenvalues (<span className="font-mono">λ₁, λ₂</span>) instantly.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Grid className="h-4 w-4 text-primary" />
              2×2 Matrix [a, b; c, d]
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <Input type="number" value={a} onChange={(e) => setA(e.target.value)} aria-label="a" />
            <Input type="number" value={b} onChange={(e) => setB(e.target.value)} aria-label="b" />
            <Input type="number" value={c} onChange={(e) => setC(e.target.value)} aria-label="c" />
            <Input type="number" value={d} onChange={(e) => setD(e.target.value)} aria-label="d" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Eigenvalues &amp; Properties</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Eigenvalues (λ₁, λ₂)</div>
              <div className="mt-1 font-mono text-xl font-extrabold text-primary">
                {result.eig1}, &nbsp;{result.eig2}
              </div>
              <div className="mt-1 font-mono text-xs text-muted-foreground">{result.charEq}</div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Trace (λ₁ + λ₂)</div>
                <div className="font-bold text-foreground">{result.trace}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Determinant (λ₁ · λ₂)</div>
                <div className="font-bold text-foreground">{result.det}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="eigenvalue-matrix-calculator"
        title="How to Find Eigenvalues of a 2×2 Matrix"
        steps={[
          "Enter the 4 entries of your 2×2 matrix.",
          "Solve the characteristic quadratic λ² − Trace(A)·λ + Det(A) = 0.",
        ]}
        faqs={[
          {
            question: "How can I quickly verify eigenvalues?",
            answer: "The sum of eigenvalues always equals the Trace, and their product equals the Determinant.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/matrix-calculator", label: "Matrix & Determinant Solver" },
          { href: "/tools/de-moivre-roots-calculator", label: "De Moivre's Complex Roots Calc" },
        ]}
      />
    </div>
  );
}
