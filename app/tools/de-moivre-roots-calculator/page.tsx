"use client";

import { useMemo, useState } from "react";
import { Compass } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function DeMoivreRootsCalculatorPage() {
  const [realPart, setRealPart] = useState("1");
  const [imagPart, setImagPart] = useState("1");
  const [powerN, setPowerN] = useState("3");

  const result = useMemo(() => {
    const a = parseFloat(realPart) || 0;
    const b = parseFloat(imagPart) || 0;
    const n = Math.min(8, Math.max(1, parseInt(powerN, 10) || 2));

    const r = Math.hypot(a, b);
    const thetaRad = Math.atan2(b, a);
    const thetaDeg = (thetaRad * 180) / Math.PI;

    // z^n = r^n (cos nθ + i sin nθ)
    const rn = Math.pow(r, n);
    const znReal = rn * Math.cos(n * thetaRad);
    const znImag = rn * Math.sin(n * thetaRad);

    // n-th roots
    const rootR = Math.pow(r, 1 / n);
    const roots = Array.from({ length: n }, (_, k) => {
      const ang = (thetaRad + 2 * Math.PI * k) / n;
      const rx = rootR * Math.cos(ang);
      const ry = rootR * Math.sin(ang);
      const sign = ry >= 0 ? "+" : "−";
      return `w${k} = ${rx.toFixed(3)} ${sign} ${Math.abs(ry).toFixed(3)}i`;
    });

    const znSign = znImag >= 0 ? "+" : "−";
    return {
      r: r.toFixed(4),
      thetaDeg: thetaDeg.toFixed(2),
      znStr: `${znReal.toFixed(3)} ${znSign} ${Math.abs(znImag).toFixed(3)}i`,
      roots,
    };
  }, [realPart, imagPart, powerN]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          De Moivre&apos;s Complex Roots &amp; Polar Form
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Convert <span className="font-mono">z = a + bi</span> to Polar Form (<span className="font-mono">r∠θ</span>), compute <span className="font-mono">zⁿ</span>, and list all <span className="font-mono">n</span>-th roots.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Compass className="h-4 w-4 text-primary" />
              Complex Number &amp; Order n
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Real (a)</label>
              <Input type="number" step="0.5" value={realPart} onChange={(e) => setRealPart(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Imag (b)</label>
              <Input type="number" step="0.5" value={imagPart} onChange={(e) => setImagPart(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">n (1–8)</label>
              <Input type="number" min={1} max={8} value={powerN} onChange={(e) => setPowerN(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Polar Form &amp; zⁿ</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Polar Form (r ∠ θ)</div>
              <div className="mt-1 font-mono text-xl font-extrabold text-primary">
                {result.r} ∠ {result.thetaDeg}°
              </div>
            </div>
            <div className="rounded-lg border border-border bg-muted/30 p-3 text-sm">
              <div className="text-xs text-muted-foreground">Power z^{powerN}</div>
              <div className="font-mono font-bold text-foreground">{result.znStr}</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">All {powerN}-th Roots (z^(1/{powerN}))</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2 sm:grid-cols-2">
          {result.roots.map((rt) => (
            <div key={rt} className="rounded-lg border border-border bg-muted/30 px-3 py-2 font-mono text-sm font-semibold">
              {rt}
            </div>
          ))}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="de-moivre-roots-calculator"
        title="How De Moivre's Theorem Computes Powers & Roots"
        steps={[
          "Enter real part a, imaginary part b, and integer order n.",
          "Inspect modulus r, principal argument θ, zⁿ, and all n distinct roots spaced by 360°/n.",
        ]}
        faqs={[
          {
            question: "How many n-th roots does any non-zero complex number have?",
            answer: "Exactly n distinct complex roots equally spaced on a circle of radius r^(1/n).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/complex-calculator", label: "Complex Number Arithmetic" },
          { href: "/tools/eigenvalue-matrix-calculator", label: "2×2 Matrix Eigenvalues" },
        ]}
      />
    </div>
  );
}
