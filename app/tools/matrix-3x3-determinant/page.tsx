"use client";

import { useMemo, useState } from "react";
import { Grid3x3 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Matrix3x3DeterminantPage() {
  const [m, setM] = useState([
    "2", "1", "3",
    "0", "4", "1",
    "5", "2", "1",
  ]);

  const setCell = (idx: number, val: string) => {
    setM((prev) => prev.map((c, i) => (i === idx ? val : c)));
  };

  const res = useMemo(() => {
    const v = m.map((x) => parseFloat(x) || 0);
    const [a, b, c, d, e, f, g, h, i] = v;
    const det = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
    const trace = a + e + i;
    return {
      det: det.toFixed(3).replace(/\.?0+$/, ""),
      trace: trace.toFixed(3).replace(/\.?0+$/, ""),
      invertible: Math.abs(det) > 1e-9,
    };
  }, [m]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          3×3 Matrix Determinant &amp; Trace Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Determinant, Trace, and Invertibility for any 3×3 matrix.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Grid3x3 className="h-4 w-4 text-primary" />
              3×3 Matrix Entries
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-2">
            {m.map((val, idx) => (
              <Input
                key={idx}
                type="number"
                value={val}
                onChange={(e) => setCell(idx, e.target.value)}
                className="text-center font-mono"
              />
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Matrix Properties</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Determinant |A|</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{res.det}</div>
              <div className="text-xs text-muted-foreground">
                {res.invertible ? "Non-Singular (Invertible)" : "Singular (Not Invertible)"}
              </div>
            </div>
            <div className="rounded-lg border border-border bg-muted/30 p-3 text-sm">
              Trace (a₁₁ + a₂₂ + a₃₃): <span className="font-bold">{res.trace}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="matrix-3x3-determinant"
        title="How 3×3 Determinant Is Expanded"
        steps={[
          "Enter all 9 elements of the 3×3 matrix.",
          "If |A| ≠ 0, the matrix is Non-Singular and has a unique inverse A⁻¹.",
        ]}
        faqs={[
          {
            question: "What is the Trace of a matrix?",
            answer: "The sum of its main diagonal elements.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/eigenvalue-matrix-calculator", label: "2×2 Matrix Eigenvalues" },
          { href: "/tools/matrix-calculator", label: "Matrix & Determinant Solver" },
        ]}
      />
    </div>
  );
}
