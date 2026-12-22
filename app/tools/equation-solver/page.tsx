"use client";

import { useMemo, useState } from "react";
import { Sigma } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Mode = "quadratic" | "linear";

export default function EquationSolverPage() {
  const [mode, setMode] = useState<Mode>("quadratic");

  // Quadratic: ax^2 + bx + c = 0
  const [a, setA] = useState("1");
  const [b, setB] = useState("-5");
  const [c, setC] = useState("6");

  // Linear: a1x + b1y = c1, a2x + b2y = c2
  const [a1, setA1] = useState("2");
  const [b1, setB1] = useState("3");
  const [c1, setC1] = useState("13");
  const [a2, setA2] = useState("1");
  const [b2, setB2] = useState("-1");
  const [c2, setC2] = useState("-1");

  const quadResult = useMemo(() => {
    const na = Number(a) || 0;
    const nb = Number(b) || 0;
    const nc = Number(c) || 0;

    if (na === 0) {
      if (nb === 0) {
        return {
          valid: false,
          nature: "Not an equation (a = 0, b = 0)",
          discriminant: 0,
          root1: "—",
          root2: "—",
        };
      }
      const x = -nc / nb;
      return {
        valid: true,
        nature: "Linear Equation (a = 0)",
        discriminant: 0,
        root1: `x = ${Number(x.toFixed(4))}`,
        root2: "—",
      };
    }

    const d = nb * nb - 4 * na * nc;
    if (d > 0) {
      const r1 = (-nb + Math.sqrt(d)) / (2 * na);
      const r2 = (-nb - Math.sqrt(d)) / (2 * na);
      return {
        valid: true,
        nature: "Two Distinct Real Roots",
        discriminant: d,
        root1: `x₁ = ${Number(r1.toFixed(4))}`,
        root2: `x₂ = ${Number(r2.toFixed(4))}`,
      };
    }
    if (d === 0) {
      const r = -nb / (2 * na);
      return {
        valid: true,
        nature: "Two Equal Real Roots",
        discriminant: d,
        root1: `x₁ = x₂ = ${Number(r.toFixed(4))}`,
        root2: "Equal Root",
      };
    }

    const real = (-nb / (2 * na)).toFixed(4);
    const imag = (Math.sqrt(-d) / (2 * na)).toFixed(4);
    return {
      valid: true,
      nature: "Two Complex Roots",
      discriminant: d,
      root1: `x₁ = ${Number(real)} + ${Number(imag)}i`,
      root2: `x₂ = ${Number(real)} - ${Number(imag)}i`,
    };
  }, [a, b, c]);

  const linearResult = useMemo(() => {
    const nA1 = Number(a1) || 0;
    const nB1 = Number(b1) || 0;
    const nC1 = Number(c1) || 0;
    const nA2 = Number(a2) || 0;
    const nB2 = Number(b2) || 0;
    const nC2 = Number(c2) || 0;

    const det = nA1 * nB2 - nA2 * nB1;
    const detX = nC1 * nB2 - nC2 * nB1;
    const detY = nA1 * nC2 - nA2 * nC1;

    if (det === 0) {
      return {
        unique: false,
        status:
          detX === 0 && detY === 0
            ? "Infinite Solutions (Coincident Lines)"
            : "No Solution (Parallel Lines)",
        x: "—",
        y: "—",
      };
    }

    return {
      unique: true,
      status: "Unique Solution",
      x: String(Number((detX / det).toFixed(4))),
      y: String(Number((detY / det).toFixed(4))),
    };
  }, [a1, b1, c1, a2, b2, c2]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Quadratic &amp; Linear Equation Solver
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Solve quadratic equations (ax² + bx + c = 0) and 2-variable simultaneous
          linear equations instantly with discriminant and roots.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          variant={mode === "quadratic" ? "default" : "outline"}
          onClick={() => setMode("quadratic")}
        >
          Quadratic (ax² + bx + c = 0)
        </Button>
        <Button
          type="button"
          size="sm"
          variant={mode === "linear" ? "default" : "outline"}
          onClick={() => setMode("linear")}
        >
          Linear System (x, y)
        </Button>
      </div>

      {mode === "quadratic" ? (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Sigma className="h-4 w-4 text-primary" />
                Enter Coefficients (ax² + bx + c = 0)
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="q-a">a</Label>
                <Input
                  id="q-a"
                  type="number"
                  value={a}
                  onChange={(e) => setA(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="q-b">b</Label>
                <Input
                  id="q-b"
                  type="number"
                  value={b}
                  onChange={(e) => setB(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="q-c">c</Label>
                <Input
                  id="q-c"
                  type="number"
                  value={c}
                  onChange={(e) => setC(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-base">Roots &amp; Discriminant</CardTitle>
              <Badge variant="secondary">{quadResult.nature}</Badge>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="rounded-lg border border-border bg-muted/40 p-3 text-sm">
                Discriminant (D = b² − 4ac):{" "}
                <span className="font-bold">{quadResult.discriminant}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-border p-3 text-center">
                  <div className="text-xs text-muted-foreground">Root 1</div>
                  <div className="mt-1 font-bold text-foreground">
                    {quadResult.root1}
                  </div>
                </div>
                <div className="rounded-lg border border-border p-3 text-center">
                  <div className="text-xs text-muted-foreground">Root 2</div>
                  <div className="mt-1 font-bold text-foreground">
                    {quadResult.root2}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Sigma className="h-4 w-4 text-primary" />
                Enter Linear Equations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-xs text-muted-foreground">
                  Equation 1: a₁x + b₁y = c₁
                </Label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  <Input
                    type="number"
                    placeholder="a1"
                    value={a1}
                    onChange={(e) => setA1(e.target.value)}
                  />
                  <Input
                    type="number"
                    placeholder="b1"
                    value={b1}
                    onChange={(e) => setB1(e.target.value)}
                  />
                  <Input
                    type="number"
                    placeholder="c1"
                    value={c1}
                    onChange={(e) => setC1(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">
                  Equation 2: a₂x + b₂y = c₂
                </Label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  <Input
                    type="number"
                    placeholder="a2"
                    value={a2}
                    onChange={(e) => setA2(e.target.value)}
                  />
                  <Input
                    type="number"
                    placeholder="b2"
                    value={b2}
                    onChange={(e) => setB2(e.target.value)}
                  />
                  <Input
                    type="number"
                    placeholder="c2"
                    value={c2}
                    onChange={(e) => setC2(e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-base">Solution (x, y)</CardTitle>
              <Badge variant={linearResult.unique ? "default" : "secondary"}>
                {linearResult.status}
              </Badge>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-border bg-muted/40 p-4 text-center">
                <div className="text-xs text-muted-foreground">Value of x</div>
                <div className="mt-1 text-2xl font-extrabold text-foreground">
                  {linearResult.x}
                </div>
              </div>
              <div className="rounded-lg border border-border bg-muted/40 p-4 text-center">
                <div className="text-xs text-muted-foreground">Value of y</div>
                <div className="mt-1 text-2xl font-extrabold text-foreground">
                  {linearResult.y}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="equation-solver"
        title="How to Solve Quadratic & Linear Equations Online"
        steps={[
          "Choose Quadratic (ax² + bx + c = 0) or Linear System (x, y).",
          "Enter the coefficients a, b, c (or a₁, b₁, c₁ and a₂, b₂, c₂).",
          "View the Discriminant, nature of roots, and exact solution immediately.",
        ]}
        faqs={[
          {
            question: "Does it solve complex (imaginary) roots too?",
            answer:
              "Yes, when Discriminant D < 0, it displays both complex roots in a + bi and a - bi form.",
          },
          {
            question: "How are 2-variable linear equations solved?",
            answer:
              "It uses Cramer's Rule determinants (Δ, Δx, Δy) to find exact x and y values.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/unit-converter", label: "Science Unit Converter" },
          { href: "/tools/base-converter", label: "Binary / Hex Converter" },
          { href: "/tools/percentage-cgpa", label: "Percentage & CGPA Calc" },
        ]}
      />
    </div>
  );
}
