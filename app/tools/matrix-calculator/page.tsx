"use client";

import { useMemo, useState } from "react";
import { Grid3X3 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function fmtNum(v: number) {
  return Number.isInteger(v) ? String(v) : String(Number(v.toFixed(4)));
}

export default function MatrixCalculatorPage() {
  const [size, setSize] = useState<2 | 3>(3);
  const [m2, setM2] = useState<number[][]>([
    [4, 7],
    [2, 6],
  ]);
  const [m3, setM3] = useState<number[][]>([
    [1, 2, 3],
    [0, 1, 4],
    [5, 6, 0],
  ]);

  const result = useMemo(() => {
    if (size === 2) {
      const [[a, b], [c, d]] = m2;
      const det = a * d - b * c;
      const transpose = [
        [a, c],
        [b, d],
      ];
      const inverse =
        det !== 0
          ? [
              [d / det, -b / det],
              [-c / det, a / det],
            ]
          : null;
      return { det, transpose, inverse };
    }

    const [[a, b, c], [d, e, f], [g, h, i]] = m3;
    const c00 = e * i - f * h;
    const c01 = -(d * i - f * g);
    const c02 = d * h - e * g;
    const c10 = -(b * i - c * h);
    const c11 = a * i - c * g;
    const c12 = -(a * h - b * g);
    const c20 = b * f - c * e;
    const c21 = -(a * f - c * d);
    const c22 = a * e - b * d;

    const det = a * c00 + b * c01 + c * c02;
    const transpose = [
      [a, d, g],
      [b, e, h],
      [c, f, i],
    ];
    const inverse =
      det !== 0
        ? [
            [c00 / det, c10 / det, c20 / det],
            [c01 / det, c11 / det, c21 / det],
            [c02 / det, c12 / det, c22 / det],
          ]
        : null;

    return { det, transpose, inverse };
  }, [size, m2, m3]);

  const activeMatrix = size === 2 ? m2 : m3;

  function updateCell(r: number, c: number, val: string) {
    const num = Number(val) || 0;
    if (size === 2) {
      setM2((prev) =>
        prev.map((row, ri) => row.map((cell, ci) => (ri === r && ci === c ? num : cell)))
      );
    } else {
      setM3((prev) =>
        prev.map((row, ri) => row.map((cell, ci) => (ri === r && ci === c ? num : cell)))
      );
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          2×2 &amp; 3×3 Matrix Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter matrix values to compute Determinant, Transpose, and Inverse
          instantly for 12th Maths and Engineering Mathematics.
        </p>
      </div>

      <div className="flex gap-2">
        <Button
          type="button"
          size="sm"
          variant={size === 2 ? "default" : "outline"}
          onClick={() => setSize(2)}
        >
          2×2 Matrix
        </Button>
        <Button
          type="button"
          size="sm"
          variant={size === 3 ? "default" : "outline"}
          onClick={() => setSize(3)}
        >
          3×3 Matrix
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Grid3X3 className="h-4 w-4 text-primary" />
              Input Matrix A ({size}×{size})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {activeMatrix.map((row, r) => (
              <div
                key={r}
                className={`grid gap-2 ${size === 2 ? "grid-cols-2" : "grid-cols-3"}`}
              >
                {row.map((val, c) => (
                  <Input
                    key={c}
                    type="number"
                    value={val}
                    onChange={(e) => updateCell(r, c, e.target.value)}
                    className="text-center font-mono"
                  />
                ))}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Determinant &amp; Results</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border border-border bg-muted/40 p-4 text-center">
              <div className="text-xs text-muted-foreground">Determinant |A|</div>
              <div className="mt-1 text-3xl font-extrabold text-primary">
                {fmtNum(result.det)}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-border p-3">
                <div className="mb-2 text-xs font-semibold text-muted-foreground">
                  Transpose (Aᵀ)
                </div>
                <div className="space-y-1 font-mono text-xs">
                  {result.transpose.map((row, idx) => (
                    <div key={idx} className="flex justify-around">
                      {row.map((v, j) => (
                        <span key={j}>{fmtNum(v)}</span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-border p-3">
                <div className="mb-2 text-xs font-semibold text-muted-foreground">
                  Inverse (A⁻¹)
                </div>
                {result.inverse ? (
                  <div className="space-y-1 font-mono text-xs">
                    {result.inverse.map((row, idx) => (
                      <div key={idx} className="flex justify-around">
                        {row.map((v, j) => (
                          <span key={j}>{fmtNum(v)}</span>
                        ))}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-destructive">
                    Singular matrix (|A| = 0), no inverse exists.
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="matrix-calculator"
        title="How to Calculate Determinant, Transpose & Inverse of a Matrix"
        steps={[
          "Select 2×2 or 3×3 matrix size.",
          "Enter the numeric entries of Matrix A.",
          "Instantly view Determinant |A|, Transpose (Aᵀ), and Inverse (A⁻¹).",
        ]}
        faqs={[
          {
            question: "When does a matrix not have an inverse?",
            answer:
              "When the Determinant |A| equals 0, the matrix is singular and has no inverse.",
          },
          {
            question: "Can I enter negative or decimal values?",
            answer:
              "Yes, both negative numbers and decimals are supported.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/equation-solver", label: "Equation Solver" },
          { href: "/tools/scientific-calculator", label: "Scientific Calculator" },
          { href: "/tools/statistics-calculator", label: "Statistics Calculator" },
        ]}
      />
    </div>
  );
}
