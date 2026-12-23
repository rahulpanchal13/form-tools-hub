"use client";

import { useMemo, useState } from "react";
import { Sigma } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type FnKey = "exp" | "sin" | "cos" | "ln1p";

export default function TaylorSeriesCalculatorPage() {
  const [fnKey, setFnKey] = useState<FnKey>("exp");
  const [xText, setXText] = useState("0.5");
  const [termsText, setTermsText] = useState("4");

  const result = useMemo(() => {
    const x = parseFloat(xText) || 0;
    const nTerms = Math.min(15, Math.max(1, parseInt(termsText, 10) || 1));

    let approx = 0;
    let exact = 0;

    if (fnKey === "exp") {
      exact = Math.exp(x);
      let term = 1;
      for (let k = 0; k < nTerms; k++) {
        if (k > 0) term = (term * x) / k;
        approx += term;
      }
    } else if (fnKey === "sin") {
      exact = Math.sin(x);
      for (let k = 0; k < nTerms; k++) {
        const power = 2 * k + 1;
        let fact = 1;
        for (let j = 2; j <= power; j++) fact *= j;
        approx += ((k % 2 === 0 ? 1 : -1) * Math.pow(x, power)) / fact;
      }
    } else if (fnKey === "cos") {
      exact = Math.cos(x);
      for (let k = 0; k < nTerms; k++) {
        const power = 2 * k;
        let fact = 1;
        for (let j = 2; j <= power; j++) fact *= j;
        approx += ((k % 2 === 0 ? 1 : -1) * Math.pow(x, power)) / fact;
      }
    } else {
      const clamped = Math.max(-0.99, Math.min(1, x));
      exact = Math.log(1 + clamped);
      for (let k = 1; k <= nTerms; k++) {
        approx += ((k % 2 === 1 ? 1 : -1) * Math.pow(clamped, k)) / k;
      }
    }

    const err = Math.abs(exact - approx);
    return {
      approx: approx.toFixed(8),
      exact: exact.toFixed(8),
      err: err.toExponential(3),
    };
  }, [fnKey, xText, termsText]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Taylor &amp; Maclaurin Series Error Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compare <span className="font-mono">N</span>-term Maclaurin polynomial approximations against exact function values.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sigma className="h-4 w-4 text-primary" />
              Function &amp; Terms
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <select
              value={fnKey}
              onChange={(e) => setFnKey(e.target.value as FnKey)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
            >
              <option value="exp">e^x</option>
              <option value="sin">sin(x) (x in radians)</option>
              <option value="cos">cos(x) (x in radians)</option>
              <option value="ln1p">ln(1 + x) (|x| ≤ 1)</option>
            </select>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Point x</label>
                <Input type="number" step="0.1" value={xText} onChange={(e) => setXText(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Terms N (1–15)</label>
                <Input type="number" min={1} max={15} value={termsText} onChange={(e) => setTermsText(e.target.value)} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Approximation vs Exact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Maclaurin Approximation</div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-primary">{result.approx}</div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Exact Value</div>
                <div className="font-mono font-bold text-foreground">{result.exact}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Absolute Error</div>
                <div className="font-mono font-bold text-foreground">{result.err}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="taylor-series-calculator"
        title="How Maclaurin Series Truncation Error Shrinks"
        steps={[
          "Select e^x, sin(x), cos(x), or ln(1+x), enter x, and pick the number of series terms N.",
          "Observe how adding terms rapidly decreases truncation error near x = 0.",
        ]}
        faqs={[
          {
            question: "What is the Maclaurin series?",
            answer: "It is a Taylor series centered at a = 0.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/root-finding-calculator", label: "Bisection & Newton-Raphson" },
          { href: "/tools/numerical-integration-calculator", label: "Trapezoidal & Simpson's 1/3 Rule" },
        ]}
      />
    </div>
  );
}
