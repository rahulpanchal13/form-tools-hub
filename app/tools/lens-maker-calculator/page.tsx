"use client";

import { useMemo, useState } from "react";
import { Eye } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LensMakerCalculatorPage() {
  const [nLens, setNLens] = useState("1.5");
  const [r1Cm, setR1Cm] = useState("20");
  const [r2Cm, setR2Cm] = useState("-20");

  const result = useMemo(() => {
    const n = parseFloat(nLens) || 1.5;
    const r1 = parseFloat(r1Cm) || 20;
    const r2 = parseFloat(r2Cm) || -20;

    const invF = (n - 1) * (1 / r1 - 1 / r2); // cm^-1
    const fCm = Math.abs(invF) > 1e-9 ? 1 / invF : Infinity;
    const powerD = Number.isFinite(fCm) ? 100 / fCm : 0;

    return {
      fCm: Number.isFinite(fCm) ? fCm.toFixed(2) : "∞",
      powerD: powerD.toFixed(2),
      nature: powerD > 0 ? "Converging (Convex)" : powerD < 0 ? "Diverging (Concave)" : "Plane Glass",
    };
  }, [nLens, r1Cm, r2Cm]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Lens Maker&apos;s Formula &amp; Power Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Focal Length (<span className="font-mono">f</span>) and Dioptre Power (<span className="font-mono">P</span>) using <span className="font-mono">1/f = (n−1)(1/R₁ − 1/R₂)</span>.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Eye className="h-4 w-4 text-primary" />
              Lens Geometry (Sign Convention)
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Refractive Index n</label>
              <Input type="number" step="0.05" value={nLens} onChange={(e) => setNLens(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">R₁ (cm)</label>
              <Input type="number" value={r1Cm} onChange={(e) => setR1Cm(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">R₂ (cm)</label>
              <Input type="number" value={r2Cm} onChange={(e) => setR2Cm(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Focal Length &amp; Power</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Focal Length (f)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.fCm} cm</div>
              <div className="text-xs text-muted-foreground">{result.nature}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Optical Power (P)</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.powerD} D</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="lens-maker-calculator"
        title="How to Apply Sign Convention in Lens Maker's Formula"
        steps={[
          "Enter relative refractive index n and surface radii R₁, R₂ in cm.",
          "For a standard biconvex lens, R₁ is positive and R₂ is negative.",
        ]}
        faqs={[
          {
            question: "What is the focal length of an equiconvex lens with n=1.5 and R=20 cm?",
            answer: "f = R / (2(n − 1)) = 20 / 1 = +20 cm (+5.0 Dioptres).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/optics-lens-calculator", label: "Thin Lens & Mirror Calculator" },
          { href: "/tools/snells-law-calculator", label: "Snell's Law & Critical Angle" },
        ]}
      />
    </div>
  );
}
