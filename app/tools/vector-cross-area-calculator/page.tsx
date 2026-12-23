"use client";

import { useMemo, useState } from "react";
import { Move3d } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function VectorCrossAreaCalculatorPage() {
  const [ax, setAx] = useState("2");
  const [ay, setAy] = useState("-1");
  const [az, setAz] = useState("3");

  const [bx, setBx] = useState("1");
  const [by, setBy] = useState("4");
  const [bz, setBz] = useState("-2");

  const res = useMemo(() => {
    const a1 = parseFloat(ax) || 0;
    const a2 = parseFloat(ay) || 0;
    const a3 = parseFloat(az) || 0;
    const b1 = parseFloat(bx) || 0;
    const b2 = parseFloat(by) || 0;
    const b3 = parseFloat(bz) || 0;

    const cx = a2 * b3 - a3 * b2;
    const cy = a3 * b1 - a1 * b3;
    const cz = a1 * b2 - a2 * b1;

    const mag = Math.hypot(cx, cy, cz);
    const triArea = mag / 2;
    const dot = a1 * b1 + a2 * b2 + a3 * b3;

    return {
      crossStr: `(${cx.toFixed(2)}, ${cy.toFixed(2)}, ${cz.toFixed(2)})`,
      mag: mag.toFixed(3),
      triArea: triArea.toFixed(3),
      dot: dot.toFixed(2),
    };
  }, [ax, ay, az, bx, by, bz]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Vector Cross Product &amp; Triangle Area Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute <span className="font-mono">a × b</span>, Parallelogram Area (<span className="font-mono">|a × b|</span>), Triangle Area (<span className="font-mono">½|a × b|</span>), and Dot Product.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Move3d className="h-4 w-4 text-primary" />
              3D Vectors (i, j, k)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <Input type="number" value={ax} onChange={(e) => setAx(e.target.value)} placeholder="a_x" />
              <Input type="number" value={ay} onChange={(e) => setAy(e.target.value)} placeholder="a_y" />
              <Input type="number" value={az} onChange={(e) => setAz(e.target.value)} placeholder="a_z" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <Input type="number" value={bx} onChange={(e) => setBx(e.target.value)} placeholder="b_x" />
              <Input type="number" value={by} onChange={(e) => setBy(e.target.value)} placeholder="b_y" />
              <Input type="number" value={bz} onChange={(e) => setBz(e.target.value)} placeholder="b_z" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Vector Products &amp; Area</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Cross Product (a × b)</div>
              <div className="mt-1 font-mono text-xl font-extrabold text-primary">{res.crossStr}</div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-sm">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-[11px] text-muted-foreground">Parallelogram</div>
                <div className="font-bold">{res.mag}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-[11px] text-muted-foreground">Triangle Area</div>
                <div className="font-bold">{res.triArea}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-[11px] text-muted-foreground">Dot (a · b)</div>
                <div className="font-bold">{res.dot}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="vector-cross-area-calculator"
        title="How Cross Product Finds Area & Normal Vector"
        steps={[
          "Enter (x, y, z) components of vectors a and b.",
          "Magnitude |a × b| equals parallelogram area; half of it equals triangle area.",
        ]}
        faqs={[
          {
            question: "When is a × b = 0?",
            answer: "When vectors a and b are parallel or collinear.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/vector-calculator", label: "2D/3D Vector Magnitude & Angle" },
          { href: "/tools/matrix-3x3-determinant", label: "3×3 Matrix Determinant Calc" },
        ]}
      />
    </div>
  );
}
