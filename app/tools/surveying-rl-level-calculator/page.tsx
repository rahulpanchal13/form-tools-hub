"use client";

import { useMemo, useState } from "react";
import { Compass } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SurveyingRlLevelCalculatorPage() {
  const [bmRl, setBmRl] = useState("100.000");
  const [bs, setBs] = useState("1.450");
  const [isReadings, setIsReadings] = useState("1.820, 2.110");
  const [fs, setFs] = useState("2.450");

  const res = useMemo(() => {
    const bm = parseFloat(bmRl) || 0;
    const backsight = parseFloat(bs) || 0;
    const foresight = parseFloat(fs) || 0;
    const inters = isReadings
      .split(/[\s,]+/)
      .map(Number)
      .filter((v) => !Number.isNaN(v));

    const hi = bm + backsight;
    const interRls = inters.map((v, i) => ({
      station: `IS ${i + 1}`,
      reading: v.toFixed(3),
      rl: (hi - v).toFixed(3),
    }));
    const finalRl = hi - foresight;
    const riseOrFall = finalRl - bm;

    return {
      hi: hi.toFixed(3),
      interRls,
      finalRl: finalRl.toFixed(3),
      riseOrFall: riseOrFall.toFixed(3),
      checkPass: Math.abs((backsight - foresight) - riseOrFall) < 1e-6,
    };
  }, [bmRl, bs, isReadings, fs]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Civil Surveying HI &amp; Reduced Level (RL) Calc
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Height of Instrument (<span className="font-mono">HI = BM + BS</span>) and Reduced Levels (<span className="font-mono">RL = HI − IS/FS</span>).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Compass className="h-4 w-4 text-primary" />
            Staff Readings (m)
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-4">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Benchmark RL (m)</label>
            <Input type="number" step="0.01" value={bmRl} onChange={(e) => setBmRl(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Backsight BS (m)</label>
            <Input type="number" step="0.01" value={bs} onChange={(e) => setBs(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Intermediate IS (m)</label>
            <Input value={isReadings} onChange={(e) => setIsReadings(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Foresight FS (m)</label>
            <Input type="number" step="0.01" value={fs} onChange={(e) => setFs(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Height of Instrument (HI)</div>
          <div className="text-2xl font-extrabold text-primary">{res.hi} m</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Last Station RL</div>
          <div className="text-2xl font-extrabold text-foreground">{res.finalRl} m</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Arithmetic Check (ΣBS−ΣFS)</div>
          <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {res.riseOrFall} m ({res.checkPass ? "OK" : "Err"})
          </div>
        </div>
      </div>

      {res.interRls.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Intermediate Station RLs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm font-mono">
            {res.interRls.map((r) => (
              <div key={r.station} className="flex justify-between rounded bg-muted/30 px-3 py-1.5">
                <span>{r.station} (IS = {r.reading} m)</span>
                <span className="font-bold text-primary">RL = {r.rl} m</span>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="surveying-rl-level-calculator"
        title="How Height of Instrument (HI) Levelling Works"
        steps={[
          "HI = Benchmark RL + Backsight (BS).",
          "Subtract each Intermediate Sight (IS) or Foresight (FS) from HI to obtain station RL.",
        ]}
        faqs={[
          {
            question: "What is the standard Arithmetic Check?",
            answer: "ΣBS − ΣFS must equal Last RL − First RL.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/concrete-mix-estimator", label: "Concrete Mix (M15/M20/M25)" },
          { href: "/tools/beam-bending-calculator", label: "Beam Bending & Shear Force" },
        ]}
      />
    </div>
  );
}
