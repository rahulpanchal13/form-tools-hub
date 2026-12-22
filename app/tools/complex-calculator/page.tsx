"use client";

import { useMemo, useState } from "react";
import { Sigma } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function fmtComplex(re: number, im: number): string {
  const r = Number(re.toFixed(4));
  const i = Number(im.toFixed(4));
  const sign = i >= 0 ? "+" : "-";
  return `${r} ${sign} ${Math.abs(i)}i`;
}

export default function ComplexCalculatorPage() {
  const [a, setA] = useState("3");
  const [b, setB] = useState("4");
  const [c, setC] = useState("1");
  const [d, setD] = useState("-2");

  const stats = useMemo(() => {
    const na = Number(a) || 0;
    const nb = Number(b) || 0;
    const nc = Number(c) || 0;
    const nd = Number(d) || 0;

    const add = fmtComplex(na + nc, nb + nd);
    const sub = fmtComplex(na - nc, nb - nd);
    const mul = fmtComplex(na * nc - nb * nd, na * nd + nb * nc);

    const denom = nc * nc + nd * nd;
    const div =
      denom !== 0
        ? fmtComplex(
            (na * nc + nb * nd) / denom,
            (nb * nc - na * nd) / denom
          )
        : "Undefined (÷ 0)";

    const mag1 = Math.sqrt(na * na + nb * nb);
    const deg1 = (Math.atan2(nb, na) * 180) / Math.PI;

    return { add, sub, mul, div, mag1, deg1 };
  }, [a, b, c, d]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Complex Number Calculator (a + bi &amp; Polar Form)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Addition, Subtraction, Multiplication, Division, and Polar Form
          (|z| ∠ θ) for complex numbers z₁ and z₂.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sigma className="h-4 w-4 text-primary" />
              Enter z₁ = a + bi &amp; z₂ = c + di
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>z₁ Real (a)</Label>
                <Input type="number" value={a} onChange={(e) => setA(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label>z₁ Imag (b)</Label>
                <Input type="number" value={b} onChange={(e) => setB(e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>z₂ Real (c)</Label>
                <Input type="number" value={c} onChange={(e) => setC(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label>z₂ Imag (d)</Label>
                <Input type="number" value={d} onChange={(e) => setD(e.target.value)} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Results</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            {[
              { label: "z₁ + z₂", val: stats.add },
              { label: "z₁ − z₂", val: stats.sub },
              { label: "z₁ × z₂", val: stats.mul },
              { label: "z₁ ÷ z₂", val: stats.div },
              { label: "|z₁| Magnitude", val: stats.mag1.toFixed(4) },
              { label: "θ₁ Angle (deg)", val: `${stats.deg1.toFixed(2)}°` },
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
        toolId="complex-calculator"
        title="How to Solve Complex Numbers (a + bi) & Polar Form"
        steps={[
          "Enter the real and imaginary parts of z₁ = a + bi and z₂ = c + di.",
          "Instantly view z₁ + z₂, z₁ − z₂, z₁ × z₂, and z₁ ÷ z₂.",
          "Check Magnitude |z₁| = √(a² + b²) and Angle θ₁ in degrees.",
        ]}
        faqs={[
          {
            question: "How is Polar Form calculated?",
            answer:
              "Magnitude r = √(a² + b²) and angle θ = atan2(b, a) in degrees.",
          },
          {
            question: "What if z₂ is 0 + 0i during division?",
            answer:
              "Division by zero is undefined and clearly marked.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/equation-solver", label: "Equation Solver" },
          { href: "/tools/matrix-calculator", label: "Matrix Solver" },
          { href: "/tools/scientific-calculator", label: "Scientific Calculator" },
        ]}
      />
    </div>
  );
}
