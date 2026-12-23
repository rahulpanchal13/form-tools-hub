"use client";

import { useMemo, useState } from "react";
import { FunctionSquare } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface IterRow {
  step: number;
  x: number;
  fx: number;
}

export default function RootFindingCalculatorPage() {
  const [method, setMethod] = useState<"Newton" | "Bisection">("Newton");
  // f(x) = a*x^3 + b*x^2 + c*x + d
  const [a, setA] = useState("1");
  const [b, setB] = useState("0");
  const [c, setC] = useState("-2");
  const [d, setD] = useState("-5");

  const [x0, setX0] = useState("2");
  const [intervalA, setIntervalA] = useState("2");
  const [intervalB, setIntervalB] = useState("3");

  const sim = useMemo(() => {
    const va = parseFloat(a) || 0;
    const vb = parseFloat(b) || 0;
    const vc = parseFloat(c) || 0;
    const vd = parseFloat(d) || 0;

    const f = (x: number) => va * x * x * x + vb * x * x + vc * x + vd;
    const df = (x: number) => 3 * va * x * x + 2 * vb * x + vc;

    const rows: IterRow[] = [];
    if (method === "Newton") {
      let cur = parseFloat(x0) || 0;
      for (let i = 1; i <= 8; i++) {
        const fx = f(cur);
        rows.push({ step: i, x: cur, fx });
        const dfx = df(cur);
        if (Math.abs(dfx) < 1e-10 || Math.abs(fx) < 1e-9) break;
        cur = cur - fx / dfx;
      }
      return { rows, error: "" };
    }

    let lo = parseFloat(intervalA) || 0;
    let hi = parseFloat(intervalB) || 1;
    if (f(lo) * f(hi) > 0) {
      return { rows: [], error: "f(a) and f(b) must have opposite signs for Bisection." };
    }
    for (let i = 1; i <= 10; i++) {
      const mid = (lo + hi) / 2;
      const fmid = f(mid);
      rows.push({ step: i, x: mid, fx: fmid });
      if (Math.abs(fmid) < 1e-9) break;
      if (f(lo) * fmid < 0) hi = mid;
      else lo = mid;
    }
    return { rows, error: "" };
  }, [method, a, b, c, d, x0, intervalA, intervalB]);

  const finalRoot = sim.rows.length > 0 ? sim.rows[sim.rows.length - 1].x.toFixed(6) : "—";

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Numerical Root Finder (Bisection &amp; Newton-Raphson)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve <span className="font-mono">ax³ + bx² + cx + d = 0</span> with step-by-step iterations.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <FunctionSquare className="h-4 w-4 text-primary" />
            Polynomial Coefficients
          </CardTitle>
          <div className="flex gap-2">
            <Button size="sm" variant={method === "Newton" ? "default" : "outline"} onClick={() => setMethod("Newton")}>
              Newton-Raphson
            </Button>
            <Button size="sm" variant={method === "Bisection" ? "default" : "outline"} onClick={() => setMethod("Bisection")}>
              Bisection
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-4 gap-2">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">a (x³)</label>
              <Input type="number" value={a} onChange={(e) => setA(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">b (x²)</label>
              <Input type="number" value={b} onChange={(e) => setB(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">c (x)</label>
              <Input type="number" value={c} onChange={(e) => setC(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">d (const)</label>
              <Input type="number" value={d} onChange={(e) => setD(e.target.value)} />
            </div>
          </div>

          {method === "Newton" ? (
            <div className="max-w-xs space-y-1">
              <label className="text-xs text-muted-foreground">Initial Guess x₀</label>
              <Input type="number" step="0.5" value={x0} onChange={(e) => setX0(e.target.value)} />
            </div>
          ) : (
            <div className="grid max-w-sm grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Lower Bound a</label>
                <Input type="number" step="0.5" value={intervalA} onChange={(e) => setIntervalA(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Upper Bound b</label>
                <Input type="number" step="0.5" value={intervalB} onChange={(e) => setIntervalB(e.target.value)} />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Approximate Root: {finalRoot}</CardTitle>
        </CardHeader>
        <CardContent>
          {sim.error ? (
            <p className="text-sm text-rose-600 dark:text-rose-400">{sim.error}</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs text-muted-foreground">
                    <th className="py-2 pr-4">Iteration</th>
                    <th className="py-2 pr-4">xₙ</th>
                    <th className="py-2">f(xₙ)</th>
                  </tr>
                </thead>
                <tbody>
                  {sim.rows.map((r) => (
                    <tr key={r.step} className="border-b border-border/50 font-mono">
                      <td className="py-1.5 pr-4">{r.step}</td>
                      <td className="py-1.5 pr-4 font-semibold text-primary">{r.x.toFixed(6)}</td>
                      <td className="py-1.5">{r.fx.toExponential(3)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="root-finding-calculator"
        title="How Bisection & Newton-Raphson Converge"
        steps={[
          "Enter coefficients a, b, c, d of the cubic/quadratic equation.",
          "Choose Newton-Raphson (fast quadratic convergence from x₀) or Bisection (guaranteed bracket [a, b]).",
        ]}
        faqs={[
          {
            question: "Why does Newton-Raphson converge faster?",
            answer: "Newton-Raphson uses the tangent derivative f'(x), achieving quadratic convergence near simple roots.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/numerical-integration-calculator", label: "Trapezoidal & Simpson's 1/3 Rule" },
          { href: "/tools/equation-solver", label: "Quadratic & Linear Equation Solver" },
        ]}
      />
    </div>
  );
}
