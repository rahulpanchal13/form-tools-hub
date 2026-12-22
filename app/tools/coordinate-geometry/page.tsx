"use client";

import { useMemo, useState } from "react";
import { Compass } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function CoordinateGeometryPage() {
  const [x1, setX1] = useState("2");
  const [y1, setY1] = useState("3");
  const [x2, setX2] = useState("6");
  const [y2, setY2] = useState("11");

  const stats = useMemo(() => {
    const nx1 = Number(x1) || 0;
    const ny1 = Number(y1) || 0;
    const nx2 = Number(x2) || 0;
    const ny2 = Number(y2) || 0;

    const dx = nx2 - nx1;
    const dy = ny2 - ny1;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const midX = (nx1 + nx2) / 2;
    const midY = (ny1 + ny2) / 2;

    if (dx === 0) {
      return {
        distance,
        midpoint: `(${Number(midX.toFixed(4))}, ${Number(midY.toFixed(4))})`,
        slope: "Undefined (Vertical Line)",
        equation: `x = ${nx1}`,
      };
    }

    const m = dy / dx;
    const c = ny1 - m * nx1;
    const mStr = Number(m.toFixed(4));
    const cStr = Number(Math.abs(c).toFixed(4));
    const sign = c >= 0 ? "+" : "-";

    return {
      distance,
      midpoint: `(${Number(midX.toFixed(4))}, ${Number(midY.toFixed(4))})`,
      slope: String(mStr),
      equation: `y = ${mStr}x ${sign} ${cStr}`,
    };
  }, [x1, y1, x2, y2]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Coordinate Geometry Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter two points (x₁, y₁) and (x₂, y₂) to compute Distance, Midpoint,
          Slope (m), and Straight Line Equation instantly.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Compass className="h-4 w-4 text-primary" />
              Point Coordinates
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Point 1: x₁</Label>
                <Input type="number" value={x1} onChange={(e) => setX1(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label>Point 1: y₁</Label>
                <Input type="number" value={y1} onChange={(e) => setY1(e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Point 2: x₂</Label>
                <Input type="number" value={x2} onChange={(e) => setX2(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label>Point 2: y₂</Label>
                <Input type="number" value={y2} onChange={(e) => setY2(e.target.value)} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Calculated Results</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            {[
              { label: "Distance", val: Number(stats.distance.toFixed(4)).toString() },
              { label: "Midpoint", val: stats.midpoint },
              { label: "Slope (m)", val: stats.slope },
              { label: "Line Equation", val: stats.equation },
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
        toolId="coordinate-geometry"
        title="How to Use the Coordinate Geometry Calculator"
        steps={[
          "Enter coordinates for Point 1 (x₁, y₁) and Point 2 (x₂, y₂).",
          "Instantly view Distance √((x₂−x₁)² + (y₂−y₁)²) and Midpoint.",
          "Check Slope (m) and Straight Line Equation y = mx + c.",
        ]}
        faqs={[
          {
            question: "What happens if x₁ equals x₂?",
            answer:
              "That represents a vertical line, so Slope is undefined and the equation is x = x₁.",
          },
          {
            question: "Can I enter negative coordinates?",
            answer:
              "Yes, negative integers and decimals are fully supported.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/equation-solver", label: "Equation Solver" },
          { href: "/tools/geometry-calculator", label: "2D/3D Geometry Calc" },
          { href: "/tools/complex-calculator", label: "Complex Number Calc" },
        ]}
      />
    </div>
  );
}
