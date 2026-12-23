"use client";

import { useMemo, useState } from "react";
import { Compass } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Geometry3dDirectionCosinesPage() {
  const [p1, setP1] = useState(["1", "2", "3"]);
  const [p2, setP2] = useState(["4", "6", "3"]);
  const [mRatio, setMRatio] = useState("1");
  const [nRatio, setNRatio] = useState("2");

  const res = useMemo(() => {
    const [x1, y1, z1] = p1.map((v) => parseFloat(v) || 0);
    const [x2, y2, z2] = p2.map((v) => parseFloat(v) || 0);
    const m = parseFloat(mRatio) || 1;
    const n = parseFloat(nRatio) || 1;

    const dx = x2 - x1;
    const dy = y2 - y1;
    const dz = z2 - z1;
    const dist = Math.hypot(dx, dy, dz);

    const l = dist > 0 ? dx / dist : 0;
    const mc = dist > 0 ? dy / dist : 0;
    const nc = dist > 0 ? dz / dist : 0;

    const denom = m + n || 1;
    const sx = (m * x2 + n * x1) / denom;
    const sy = (m * y2 + n * y1) / denom;
    const sz = (m * z2 + n * z1) / denom;

    return {
      dist: dist.toFixed(4),
      dr: `(${dx}, ${dy}, ${dz})`,
      dc: `(${l.toFixed(3)}, ${mc.toFixed(3)}, ${nc.toFixed(3)})`,
      mid: `(${((x1 + x2) / 2).toFixed(2)}, ${((y1 + y2) / 2).toFixed(2)}, ${((z1 + z2) / 2).toFixed(2)})`,
      sec: `(${sx.toFixed(2)}, ${sy.toFixed(2)}, ${sz.toFixed(2)})`,
    };
  }, [p1, p2, mRatio, nRatio]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          3D Distance, Section &amp; Direction Cosines Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute 3D Distance, Direction Ratios, Direction Cosines (<span className="font-mono">l, m, n</span>), and Section Point.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Compass className="h-4 w-4 text-primary" />
            3D Points &amp; Section Ratio (m : n)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {["x₁", "y₁", "z₁"].map((lbl, i) => (
              <Input
                key={lbl}
                type="number"
                placeholder={lbl}
                value={p1[i]}
                onChange={(e) => setP1((prev) => prev.map((v, idx) => (idx === i ? e.target.value : v)))}
              />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["x₂", "y₂", "z₂"].map((lbl, i) => (
              <Input
                key={lbl}
                type="number"
                placeholder={lbl}
                value={p2[i]}
                onChange={(e) => setP2((prev) => prev.map((v, idx) => (idx === i ? e.target.value : v)))}
              />
            ))}
          </div>
          <div className="grid max-w-xs grid-cols-2 gap-2">
            <Input type="number" value={mRatio} onChange={(e) => setMRatio(e.target.value)} placeholder="m" />
            <Input type="number" value={nRatio} onChange={(e) => setNRatio(e.target.value)} placeholder="n" />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Euclidean Distance |P₁P₂|</div>
          <div className="text-2xl font-extrabold text-primary">{res.dist}</div>
          <div className="text-xs text-muted-foreground">Direction Ratios: {res.dr}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Direction Cosines (l, m, n)</div>
          <div className="font-mono text-lg font-extrabold text-foreground">{res.dc}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Midpoint</div>
          <div className="font-mono text-base font-bold">{res.mid}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Section Point ({mRatio}:{nRatio})</div>
          <div className="font-mono text-base font-bold">{res.sec}</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="geometry-3d-direction-cosines"
        title="How Direction Cosines Satisfy l² + m² + n² = 1"
        steps={[
          "Enter coordinates of P₁ and P₂ plus internal ratio m:n.",
          "Dividing direction ratios (Δx, Δy, Δz) by distance |P₁P₂| yields unit direction cosines.",
        ]}
        faqs={[
          {
            question: "What is l² + m² + n²?",
            answer: "Always equal to 1 for any line in 3D space.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/vector-cross-area-calculator", label: "Vector Cross Product & Area" },
          { href: "/tools/coordinate-geometry", label: "2D Coordinate Geometry Calc" },
        ]}
      />
    </div>
  );
}
