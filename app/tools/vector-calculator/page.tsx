"use client";

import { useMemo, useState } from "react";
import { MoveUpRight } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function VectorCalculatorPage() {
  const [ax, setAx] = useState("2");
  const [ay, setAy] = useState("3");
  const [az, setAz] = useState("1");
  const [bx, setBx] = useState("4");
  const [by, setBy] = useState("-1");
  const [bz, setBz] = useState("2");

  const stats = useMemo(() => {
    const a1 = Number(ax) || 0;
    const a2 = Number(ay) || 0;
    const a3 = Number(az) || 0;
    const b1 = Number(bx) || 0;
    const b2 = Number(by) || 0;
    const b3 = Number(bz) || 0;

    const dot = a1 * b1 + a2 * b2 + a3 * b3;
    const cx = a2 * b3 - a3 * b2;
    const cy = a3 * b1 - a1 * b3;
    const cz = a1 * b2 - a2 * b1;

    const magA = Math.sqrt(a1 * a1 + a2 * a2 + a3 * a3);
    const magB = Math.sqrt(b1 * b1 + b2 * b2 + b3 * b3);

    let angleDeg = 0;
    if (magA > 0 && magB > 0) {
      const cosTheta = Math.min(1, Math.max(-1, dot / (magA * magB)));
      angleDeg = (Math.acos(cosTheta) * 180) / Math.PI;
    }

    return {
      dot,
      cross: `(${cx}, ${cy}, ${cz})`,
      magA,
      magB,
      angleDeg,
    };
  }, [ax, ay, az, bx, by, bz]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          3D Vector Calculator (Dot, Cross &amp; Angle)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter components (i, j, k) of vectors A and B to calculate Dot Product
          (A·B), Cross Product (A×B), Magnitudes, and Angle θ.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <MoveUpRight className="h-4 w-4 text-primary" />
              Vector Components (i, j, k)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-xs text-muted-foreground">Vector A</Label>
              <div className="mt-1 grid grid-cols-3 gap-2">
                <Input type="number" value={ax} onChange={(e) => setAx(e.target.value)} />
                <Input type="number" value={ay} onChange={(e) => setAy(e.target.value)} />
                <Input type="number" value={az} onChange={(e) => setAz(e.target.value)} />
              </div>
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Vector B</Label>
              <div className="mt-1 grid grid-cols-3 gap-2">
                <Input type="number" value={bx} onChange={(e) => setBx(e.target.value)} />
                <Input type="number" value={by} onChange={(e) => setBy(e.target.value)} />
                <Input type="number" value={bz} onChange={(e) => setBz(e.target.value)} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Vector Results</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            {[
              { label: "Dot Product (A · B)", val: String(Number(stats.dot.toFixed(4))) },
              { label: "Cross Product (A × B)", val: stats.cross },
              { label: "Magnitude |A|", val: stats.magA.toFixed(4) },
              { label: "Magnitude |B|", val: stats.magB.toFixed(4) },
              { label: "Angle θ (degrees)", val: `${stats.angleDeg.toFixed(2)}°` },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-border bg-muted/30 p-3"
              >
                <div className="text-xs text-muted-foreground">{item.label}</div>
                <div className="mt-1 font-mono text-sm font-bold text-foreground">
                  {item.val}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="vector-calculator"
        title="How to Calculate Dot Product, Cross Product & Angle"
        steps={[
          "Enter the i, j, k components of Vector A and Vector B.",
          "Instantly view Dot Product (scalar) and Cross Product (vector).",
          "Check Magnitudes |A|, |B| and Angle θ between the two vectors.",
        ]}
        faqs={[
          {
            question: "When are two vectors perpendicular?",
            answer:
              "When their Dot Product (A · B) equals 0, the angle between them is 90°.",
          },
          {
            question: "Can I use this for 2D vectors?",
            answer: "Yes, simply leave the third (k) component as 0.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/coordinate-geometry", label: "Coordinate Geometry" },
          { href: "/tools/matrix-calculator", label: "Matrix Solver" },
          { href: "/tools/scientific-calculator", label: "Scientific Calculator" },
        ]}
      />
    </div>
  );
}
