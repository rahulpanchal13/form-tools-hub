"use client";

import { useMemo, useState } from "react";
import { Ruler } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type BeamCase = "ss-point" | "ss-udl" | "cant-point" | "cant-udl";

export default function BeamBendingCalculatorPage() {
  const [beamCase, setBeamCase] = useState<BeamCase>("ss-point");
  const [spanL, setSpanL] = useState("6"); // m
  const [loadVal, setLoadVal] = useState("10"); // kN or kN/m

  const result = useMemo(() => {
    const l = Math.max(0.1, parseFloat(spanL) || 1);
    const w = Math.max(0, parseFloat(loadVal) || 0);

    if (beamCase === "ss-point") {
      return {
        ra: (w / 2).toFixed(2),
        rb: (w / 2).toFixed(2),
        vmax: (w / 2).toFixed(2),
        mmax: ((w * l) / 4).toFixed(2),
      };
    }
    if (beamCase === "ss-udl") {
      return {
        ra: ((w * l) / 2).toFixed(2),
        rb: ((w * l) / 2).toFixed(2),
        vmax: ((w * l) / 2).toFixed(2),
        mmax: ((w * l * l) / 8).toFixed(2),
      };
    }
    if (beamCase === "cant-point") {
      return {
        ra: w.toFixed(2),
        rb: "0.00",
        vmax: w.toFixed(2),
        mmax: (w * l).toFixed(2),
      };
    }
    return {
      ra: (w * l).toFixed(2),
      rb: "0.00",
      vmax: (w * l).toFixed(2),
      mmax: ((w * l * l) / 2).toFixed(2),
    };
  }, [beamCase, spanL, loadVal]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Beam Bending Moment &amp; Shear Force Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Support Reactions, Max Shear Force (<span className="font-mono">V_max</span>), and Max Bending Moment (<span className="font-mono">M_max</span>) for standard SOM beam cases.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Ruler className="h-4 w-4 text-primary" />
              Beam &amp; Load Case
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <select
              value={beamCase}
              onChange={(e) => setBeamCase(e.target.value as BeamCase)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
            >
              <option value="ss-point">Simply Supported — Center Point Load (W)</option>
              <option value="ss-udl">Simply Supported — Full UDL (w/m)</option>
              <option value="cant-point">Cantilever — Free-End Point Load (W)</option>
              <option value="cant-udl">Cantilever — Full UDL (w/m)</option>
            </select>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Span Length L (m)</label>
                <Input type="number" min={0.1} step="0.5" value={spanL} onChange={(e) => setSpanL(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">
                  {beamCase.includes("udl") ? "UDL w (kN/m)" : "Point Load W (kN)"}
                </label>
                <Input type="number" min={0} value={loadVal} onChange={(e) => setLoadVal(e.target.value)} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Shear &amp; Moment Summary</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-border bg-primary/10 p-3">
              <div className="text-xs text-muted-foreground">Max Bending Moment</div>
              <div className="text-xl font-extrabold text-primary">{result.mmax} kN·m</div>
            </div>
            <div className="rounded-xl border border-border bg-primary/10 p-3">
              <div className="text-xs text-muted-foreground">Max Shear Force</div>
              <div className="text-xl font-extrabold text-primary">{result.vmax} kN</div>
            </div>
            <div className="rounded-lg border border-border bg-muted/30 p-3">
              <div className="text-xs text-muted-foreground">Reaction R_A</div>
              <div className="font-bold text-foreground">{result.ra} kN</div>
            </div>
            <div className="rounded-lg border border-border bg-muted/30 p-3">
              <div className="text-xs text-muted-foreground">Reaction R_B</div>
              <div className="font-bold text-foreground">{result.rb} kN</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="beam-bending-calculator"
        title="Standard SOM Shear Force & Bending Moment Formulas"
        steps={[
          "Select Simply Supported or Cantilever beam with either Point Load or Uniformly Distributed Load (UDL).",
          "Enter span length L and load magnitude to get Reactions, V_max, and M_max.",
        ]}
        faqs={[
          {
            question: "What is M_max for a Simply Supported beam with UDL?",
            answer: "M_max = wL² / 8 at mid-span.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/elasticity-modulus-calculator", label: "Stress, Strain & Young's Modulus" },
          { href: "/tools/torque-inertia-calculator", label: "Torque & Moment of Inertia Calc" },
        ]}
      />
    </div>
  );
}
