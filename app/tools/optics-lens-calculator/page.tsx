"use client";

import { useMemo, useState } from "react";
import { Glasses } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type OpticalType = "lens" | "mirror";

export default function OpticsLensCalculatorPage() {
  const [opticalType, setOpticalType] = useState<OpticalType>("lens");
  const [focalLength, setFocalLength] = useState("15");
  const [objectDistance, setObjectDistance] = useState("-30");

  const result = useMemo(() => {
    const f = parseFloat(focalLength);
    const u = parseFloat(objectDistance);
    if (Number.isNaN(f) || Number.isNaN(u) || f === 0 || u === 0) return null;

    // Lens: 1/v = 1/f + 1/u ; Mirror: 1/v = 1/f - 1/u
    const invV = opticalType === "lens" ? 1 / f + 1 / u : 1 / f - 1 / u;
    if (Math.abs(invV) < 1e-9) {
      return {
        v: "Infinity (∞)",
        m: "∞",
        power: (100 / f).toFixed(2),
        nature: "Image formed at Infinity",
      };
    }

    const v = 1 / invV;
    const m = opticalType === "lens" ? v / u : -v / u;
    const power = 100 / f; // f in cm -> Diopters

    const isReal = opticalType === "lens" ? v > 0 : v < 0;
    const isInverted = m < 0;
    const sizeText =
      Math.abs(m) > 1.01 ? "Magnified" : Math.abs(m) < 0.99 ? "Diminished" : "Same Size";

    return {
      v: `${v.toFixed(2)} cm`,
      m: m.toFixed(3),
      power: power.toFixed(2),
      nature: `${isReal ? "Real" : "Virtual"}, ${isInverted ? "Inverted" : "Erect"}, ${sizeText}`,
    };
  }, [opticalType, focalLength, objectDistance]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Optics Lens &amp; Mirror Formula Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate Image Distance (v), Magnification (m), Diopter Power (P), and Image Nature using New Cartesian Sign Convention (cm).
        </p>
      </div>

      <div className="flex gap-2">
        <Button
          type="button"
          variant={opticalType === "lens" ? "default" : "outline"}
          onClick={() => setOpticalType("lens")}
        >
          Thin Lens (1/f = 1/v − 1/u)
        </Button>
        <Button
          type="button"
          variant={opticalType === "mirror" ? "default" : "outline"}
          onClick={() => setOpticalType("mirror")}
        >
          Spherical Mirror (1/f = 1/v + 1/u)
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Glasses className="h-4 w-4 text-primary" />
            Ray Optics Inputs (Cartesian Sign Convention in cm)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Focal Length f (cm) — +ve Convex/Concave Mirror? (+ Convex Lens, - Concave Lens)
              </label>
              <Input
                type="number"
                step="any"
                value={focalLength}
                onChange={(e) => setFocalLength(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Object Distance u (cm) — usually negative (e.g. -30)
              </label>
              <Input
                type="number"
                step="any"
                value={objectDistance}
                onChange={(e) => setObjectDistance(e.target.value)}
              />
            </div>
          </div>

          {result && (
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Image Distance (v)</div>
                <div className="mt-1 text-xl font-extrabold text-primary">{result.v}</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Magnification (m)</div>
                <div className="mt-1 text-xl font-extrabold text-foreground">{result.m}</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Power (P = 100/f)</div>
                <div className="mt-1 text-xl font-extrabold text-primary">{result.power} D</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Image Nature</div>
                <div className="mt-1 text-sm font-bold text-foreground">{result.nature}</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="optics-lens-calculator"
        title="How to Use the Lens & Mirror Formula Calculator"
        steps={[
          "Choose Thin Lens or Spherical Mirror formula.",
          "Enter Focal Length f (cm) and Object Distance u (cm) using Cartesian sign convention (object in front is negative, e.g. -30).",
          "Instantly read Image Distance v, Magnification m, Diopter Power P, and Image Nature.",
        ]}
        faqs={[
          {
            question: "What sign is used for Convex vs Concave Lens focal length?",
            answer:
              "A Convex (converging) lens has a positive focal length (+f), while a Concave (diverging) lens has a negative focal length (-f).",
          },
          {
            question: "How is Diopter Power calculated?",
            answer: "Power P (in Diopters) = 1 / f(meters) = 100 / f(cm).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/physics-motion-calculator", label: "Kinematics & Projectile" },
          { href: "/tools/lab-error-calculator", label: "Lab Error & Sig-Fig Calc" },
          { href: "/tools/formula-cheatsheet", label: "Formula Cheat Sheet" },
        ]}
      />
    </div>
  );
}
