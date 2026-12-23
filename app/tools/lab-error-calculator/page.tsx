"use client";

import { useMemo, useState } from "react";
import { FlaskConical } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function countSigFigs(raw: string): number {
  const cleaned = raw.trim().toLowerCase().split("e")[0].replace(/^[+-]/, "");
  if (!cleaned || !/^\d*\.?\d*$/.test(cleaned) || cleaned === ".") return 0;
  const hasDecimal = cleaned.includes(".");
  const digitsOnly = cleaned.replace(".", "").replace(/^0+/, "");
  if (!digitsOnly) return 0;
  if (hasDecimal) return digitsOnly.length;
  return digitsOnly.replace(/0+$/, "").length;
}

export default function LabErrorCalculatorPage() {
  const [measured, setMeasured] = useState("9.76");
  const [accepted, setAccepted] = useState("9.81");
  const [readingsRaw, setReadingsRaw] = useState("9.78, 9.82, 9.75, 9.80, 9.79");
  const [sigInput, setSigInput] = useState("0.004520");
  const [targetSig, setTargetSig] = useState("3");

  const errorResult = useMemo(() => {
    const e = parseFloat(measured);
    const t = parseFloat(accepted);
    if (Number.isNaN(e) || Number.isNaN(t)) return null;
    const absErr = Math.abs(e - t);
    const relErr = t !== 0 ? absErr / Math.abs(t) : null;
    const pctErr = relErr !== null ? relErr * 100 : null;
    return {
      absErr: absErr.toFixed(4),
      relErr: relErr !== null ? relErr.toFixed(5) : "N/A",
      pctErr: pctErr !== null ? pctErr.toFixed(3) : "N/A",
    };
  }, [measured, accepted]);

  const seriesResult = useMemo(() => {
    const nums = readingsRaw
      .split(/[\s,]+/)
      .map((v) => parseFloat(v))
      .filter((n) => !Number.isNaN(n));
    if (nums.length === 0) return null;
    const mean = nums.reduce((a, b) => a + b, 0) / nums.length;
    const meanAbsErr =
      nums.reduce((a, b) => a + Math.abs(b - mean), 0) / nums.length;
    const pctUncertainty = mean !== 0 ? (meanAbsErr / Math.abs(mean)) * 100 : 0;
    return {
      count: nums.length,
      mean: mean.toFixed(4),
      meanAbsErr: meanAbsErr.toFixed(4),
      pctUncertainty: pctUncertainty.toFixed(3),
    };
  }, [readingsRaw]);

  const sigResult = useMemo(() => {
    const count = countSigFigs(sigInput);
    const num = parseFloat(sigInput);
    const n = Math.min(8, Math.max(1, parseInt(targetSig, 10) || 3));
    if (Number.isNaN(num)) return { count, rounded: "Invalid", sci: "Invalid" };
    return {
      count,
      rounded: Number(num.toPrecision(n)).toString(),
      sci: num.toExponential(Math.max(0, n - 1)),
    };
  }, [sigInput, targetSig]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Lab Percentage Error &amp; Significant Figures
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Experimental Percentage Error, Mean Absolute Deviation from practical readings, and Significant Figures count/rounding for Science &amp; Engineering journals.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FlaskConical className="h-4 w-4 text-primary" />
            1. Percentage Error (Experimental vs Theoretical)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Experimental / Measured Value
              </label>
              <Input
                type="number"
                step="any"
                value={measured}
                onChange={(e) => setMeasured(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Theoretical / Accepted Value
              </label>
              <Input
                type="number"
                step="any"
                value={accepted}
                onChange={(e) => setAccepted(e.target.value)}
              />
            </div>
          </div>

          {errorResult && (
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Percentage Error</div>
                <div className="mt-1 text-2xl font-extrabold text-primary">
                  {errorResult.pctErr}%
                </div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Absolute Error |E − T|</div>
                <div className="mt-1 text-2xl font-extrabold text-foreground">
                  {errorResult.absErr}
                </div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <div className="text-xs text-muted-foreground">Relative Error</div>
                <div className="mt-1 text-2xl font-extrabold text-foreground">
                  {errorResult.relErr}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">2. Multiple Trial Readings Mean Error</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Enter comma-separated readings
              </label>
              <Input
                value={readingsRaw}
                onChange={(e) => setReadingsRaw(e.target.value)}
                placeholder="e.g. 9.78, 9.82, 9.75"
              />
            </div>
            {seriesResult && (
              <div className="space-y-2 text-sm">
                <div className="flex justify-between rounded-lg border border-border px-3 py-2">
                  <span className="text-muted-foreground">Readings Count</span>
                  <span className="font-bold">{seriesResult.count}</span>
                </div>
                <div className="flex justify-between rounded-lg border border-border px-3 py-2">
                  <span className="text-muted-foreground">Mean Value</span>
                  <span className="font-bold text-primary">{seriesResult.mean}</span>
                </div>
                <div className="flex justify-between rounded-lg border border-border px-3 py-2">
                  <span className="text-muted-foreground">Mean Absolute Error (±)</span>
                  <span className="font-bold">± {seriesResult.meanAbsErr}</span>
                </div>
                <div className="flex justify-between rounded-lg border border-border px-3 py-2">
                  <span className="text-muted-foreground">Percentage Uncertainty</span>
                  <span className="font-bold">{seriesResult.pctUncertainty}%</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">3. Significant Figures Counter &amp; Rounder</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2 space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Number</label>
                <Input
                  value={sigInput}
                  onChange={(e) => setSigInput(e.target.value)}
                  placeholder="0.004520"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Round To</label>
                <Input
                  type="number"
                  min={1}
                  max={8}
                  value={targetSig}
                  onChange={(e) => setTargetSig(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between rounded-lg border border-border px-3 py-2">
                <span className="text-muted-foreground">Significant Figures</span>
                <span className="font-bold text-primary">{sigResult.count}</span>
              </div>
              <div className="flex justify-between rounded-lg border border-border px-3 py-2">
                <span className="text-muted-foreground">Rounded ({targetSig} sig figs)</span>
                <span className="font-mono font-bold">{sigResult.rounded}</span>
              </div>
              <div className="flex justify-between rounded-lg border border-border px-3 py-2">
                <span className="text-muted-foreground">Scientific Notation</span>
                <span className="font-mono font-bold">{sigResult.sci}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="lab-error-calculator"
        title="How to Calculate Lab Percentage Error & Significant Figures"
        steps={[
          "Enter your Experimental reading and the standard Accepted value to find Percentage Error.",
          "Paste multiple trial readings separated by commas to compute Mean Value and ± Mean Absolute Error.",
          "Type any decimal or scientific number to count its Significant Figures and round it cleanly.",
        ]}
        faqs={[
          {
            question: "What is the formula for Percentage Error?",
            answer:
              "Percentage Error = (|Experimental Value − Theoretical Value| / |Theoretical Value|) × 100%.",
          },
          {
            question: "Do leading zeros count as significant figures?",
            answer:
              "No. For example, in 0.004520, the leading zeros do not count, while the trailing zero after the decimal does count (4 significant figures).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/statistics-calculator", label: "Mean & Std Dev Calculator" },
          { href: "/tools/scientific-notation", label: "Scientific Notation" },
          { href: "/tools/unit-converter", label: "Science Unit Converter" },
        ]}
      />
    </div>
  );
}
