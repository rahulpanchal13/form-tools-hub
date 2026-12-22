"use client";

import { useMemo, useState } from "react";
import { Shapes } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Shape = "Circle" | "Rectangle" | "Triangle" | "Cylinder" | "Cone" | "Sphere";

export default function GeometryCalculatorPage() {
  const [shape, setShape] = useState<Shape>("Circle");
  const [valA, setValA] = useState("7");
  const [valB, setValB] = useState("10");

  const results = useMemo(() => {
    const a = Math.max(0, Number(valA) || 0);
    const b = Math.max(0, Number(valB) || 0);

    if (shape === "Circle") {
      return [
        { label: "Area (πr²)", val: Math.PI * a * a },
        { label: "Circumference (2πr)", val: 2 * Math.PI * a },
        { label: "Diameter (2r)", val: 2 * a },
      ];
    }
    if (shape === "Rectangle") {
      return [
        { label: "Area (l × w)", val: a * b },
        { label: "Perimeter 2(l + w)", val: 2 * (a + b) },
        { label: "Diagonal √(l² + w²)", val: Math.sqrt(a * a + b * b) },
      ];
    }
    if (shape === "Triangle") {
      return [
        { label: "Area (½ × b × h)", val: 0.5 * a * b },
        { label: "Hypotenuse (if right-angled)", val: Math.sqrt(a * a + b * b) },
      ];
    }
    if (shape === "Cylinder") {
      return [
        { label: "Volume (πr²h)", val: Math.PI * a * a * b },
        { label: "Curved Surface (2πrh)", val: 2 * Math.PI * a * b },
        { label: "Total Surface 2πr(r + h)", val: 2 * Math.PI * a * (a + b) },
      ];
    }
    if (shape === "Cone") {
      const l = Math.sqrt(a * a + b * b);
      return [
        { label: "Volume (⅓πr²h)", val: (Math.PI * a * a * b) / 3 },
        { label: "Slant Height (l)", val: l },
        { label: "Total Surface πr(r + l)", val: Math.PI * a * (a + l) },
      ];
    }
    // Sphere
    return [
      { label: "Volume (⁴⁄₃πr³)", val: (4 / 3) * Math.PI * a * a * a },
      { label: "Surface Area (4πr²)", val: 4 * Math.PI * a * a },
    ];
  }, [shape, valA, valB]);

  const labels = useMemo(() => {
    if (shape === "Circle" || shape === "Sphere") {
      return { a: "Radius (r)", b: null };
    }
    if (shape === "Rectangle") {
      return { a: "Length (l)", b: "Width (w)" };
    }
    if (shape === "Triangle") {
      return { a: "Base (b)", b: "Height (h)" };
    }
    return { a: "Radius (r)", b: "Height (h)" };
  }, [shape]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          2D &amp; 3D Geometry Area &amp; Volume Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Area, Perimeter, Surface Area, and Volume for Circle,
          Rectangle, Triangle, Cylinder, Cone, and Sphere instantly.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          ["Circle", "Rectangle", "Triangle", "Cylinder", "Cone", "Sphere"] as Shape[]
        ).map((s) => (
          <Button
            key={s}
            type="button"
            size="sm"
            variant={shape === s ? "default" : "outline"}
            onClick={() => setShape(s)}
          >
            {s}
          </Button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Shapes className="h-4 w-4 text-primary" />
            {shape} Dimensions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="geo-a">{labels.a}</Label>
              <Input
                id="geo-a"
                type="number"
                min={0}
                step="0.1"
                value={valA}
                onChange={(e) => setValA(e.target.value)}
              />
            </div>
            {labels.b && (
              <div className="space-y-1.5">
                <Label htmlFor="geo-b">{labels.b}</Label>
                <Input
                  id="geo-b"
                  type="number"
                  min={0}
                  step="0.1"
                  value={valB}
                  onChange={(e) => setValB(e.target.value)}
                />
              </div>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {results.map((r) => (
              <div
                key={r.label}
                className="rounded-xl border border-border bg-muted/40 p-4 text-center"
              >
                <div className="text-xs text-muted-foreground">{r.label}</div>
                <div className="mt-1 text-2xl font-extrabold text-primary">
                  {Number(r.val.toFixed(4))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="geometry-calculator"
        title="How to Use the Geometry Area & Volume Calculator"
        steps={[
          "Pick a 2D or 3D shape (Circle, Rectangle, Triangle, Cylinder, Cone, or Sphere).",
          "Enter the radius, length, width, or height.",
          "View exact Area, Perimeter, Surface Area, and Volume formulas & answers.",
        ]}
        faqs={[
          {
            question: "What value of π is used?",
            answer:
              "It uses high-precision JavaScript Math.PI (3.141592653589793) for accurate mensuration results.",
          },
          {
            question: "Does Cone calculate slant height automatically?",
            answer:
              "Yes, it computes Slant Height l = √(r² + h²) and Total Surface Area automatically.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/unit-converter", label: "Science Unit Converter" },
          { href: "/tools/scientific-calculator", label: "Scientific Calculator" },
          { href: "/tools/aptitude-calculator", label: "Aptitude Helper" },
        ]}
      />
    </div>
  );
}
