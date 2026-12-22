"use client";

import { useState } from "react";
import { Calculator, Delete, History } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function factorial(n: number): number {
  if (n < 0 || !Number.isInteger(n) || n > 170) return NaN;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

// Safe recursive-descent math expression evaluator (no eval / Function)
function evaluateExpression(expr: string, isDeg: boolean): number {
  let pos = 0;
  const s = expr.replace(/\s+/g, "");

  const toRad = (v: number) => (isDeg ? (v * Math.PI) / 180 : v);

  function peek() {
    return s[pos] || "";
  }

  function consume() {
    return s[pos++];
  }

  function parseExpr(): number {
    let val = parseTerm();
    while (peek() === "+" || peek() === "-") {
      const op = consume();
      const rhs = parseTerm();
      val = op === "+" ? val + rhs : val - rhs;
    }
    return val;
  }

  function parseTerm(): number {
    let val = parsePower();
    while (peek() === "*" || peek() === "/") {
      const op = consume();
      const rhs = parsePower();
      val = op === "*" ? val * rhs : val / rhs;
    }
    return val;
  }

  function parsePower(): number {
    const base = parseUnary();
    if (peek() === "^") {
      consume();
      const exp = parsePower();
      return Math.pow(base, exp);
    }
    return base;
  }

  function parseUnary(): number {
    if (peek() === "-") {
      consume();
      return -parseUnary();
    }
    if (peek() === "+") {
      consume();
      return parseUnary();
    }
    return parsePostfix();
  }

  function parsePostfix(): number {
    let val = parsePrimary();
    while (peek() === "!") {
      consume();
      val = factorial(val);
    }
    return val;
  }

  function parsePrimary(): number {
    if (peek() === "(") {
      consume();
      const val = parseExpr();
      if (peek() === ")") consume();
      return val;
    }

    // Named constants / functions
    const rest = s.slice(pos);
    const fnMatch = rest.match(/^(sin|cos|tan|log|ln|sqrt)/);
    if (fnMatch) {
      const fn = fnMatch[1];
      pos += fn.length;
      const arg = parsePrimary();
      if (fn === "sin") return Math.sin(toRad(arg));
      if (fn === "cos") return Math.cos(toRad(arg));
      if (fn === "tan") return Math.tan(toRad(arg));
      if (fn === "log") return Math.log10(arg);
      if (fn === "ln") return Math.log(arg);
      if (fn === "sqrt") return Math.sqrt(arg);
    }

    if (rest.startsWith("pi")) {
      pos += 2;
      return Math.PI;
    }
    if (rest.startsWith("e")) {
      pos += 1;
      return Math.E;
    }

    const numMatch = rest.match(/^(\d+(\.\d+)?|\.\d+)/);
    if (numMatch) {
      pos += numMatch[1].length;
      return Number(numMatch[1]);
    }

    throw new Error("Invalid expression");
  }

  if (!s) return 0;
  const result = parseExpr();
  if (pos !== s.length || Number.isNaN(result)) {
    throw new Error("Invalid expression");
  }
  return result;
}

export default function ScientificCalculatorPage() {
  const [expr, setExpr] = useState("sin(30) + sqrt(16)");
  const [result, setResult] = useState("4.5");
  const [isDeg, setIsDeg] = useState(true);
  const [history, setHistory] = useState<{ expr: string; res: string }[]>([]);

  function append(token: string) {
    setExpr((prev) => prev + token);
  }

  function calculate() {
    try {
      const val = evaluateExpression(expr, isDeg);
      const formatted = Number.isInteger(val)
        ? String(val)
        : String(Number(val.toPrecision(10)));
      setResult(formatted);
      setHistory((prev) => [{ expr, res: formatted }, ...prev].slice(0, 12));
    } catch {
      setResult("Error");
    }
  }

  const keys = [
    ["sin(", "cos(", "tan(", "DEG/RAD"],
    ["log(", "ln(", "sqrt(", "^"],
    ["(", ")", "pi", "e"],
    ["7", "8", "9", "/"],
    ["4", "5", "6", "*"],
    ["1", "2", "3", "-"],
    ["0", ".", "!", "+"],
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Scientific Calculator with History
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Fast scientific calculator supporting sin, cos, tan, log, ln, square root,
          powers, factorials, DEG/RAD mode, and calculation history.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="flex items-center gap-2 text-base">
              <Calculator className="h-4 w-4 text-primary" />
              Calculator ({isDeg ? "DEG" : "RAD"})
            </CardTitle>
            <div className="flex gap-1.5">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setExpr((e) => e.slice(0, -1))}
                aria-label="Backspace"
              >
                <Delete className="h-3.5 w-3.5" />
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  setExpr("");
                  setResult("0");
                }}
              >
                AC
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border border-border bg-muted/40 p-4 text-right">
              <input
                value={expr}
                onChange={(e) => setExpr(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") calculate();
                }}
                className="w-full bg-transparent text-right font-mono text-sm text-muted-foreground outline-none"
                placeholder="Type expression e.g. 2^5 + log(100)"
              />
              <div className="mt-1 font-mono text-3xl font-extrabold text-foreground">
                {result}
              </div>
            </div>

            <div className="space-y-2">
              {keys.map((row, rIdx) => (
                <div key={rIdx} className="grid grid-cols-4 gap-2">
                  {row.map((k) => {
                    if (k === "DEG/RAD") {
                      return (
                        <Button
                          key={k}
                          type="button"
                          variant="secondary"
                          onClick={() => setIsDeg((d) => !d)}
                        >
                          {isDeg ? "DEG" : "RAD"}
                        </Button>
                      );
                    }
                    return (
                      <Button
                        key={k}
                        type="button"
                        variant={
                          ["/", "*", "-", "+"].includes(k) ? "secondary" : "outline"
                        }
                        className="font-mono"
                        onClick={() => append(k)}
                      >
                        {k}
                      </Button>
                    );
                  })}
                </div>
              ))}
              <Button
                type="button"
                size="lg"
                className="w-full font-mono text-base"
                onClick={calculate}
              >
                = Calculate
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <History className="h-4 w-4 text-primary" />
              History
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {history.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                Your recent calculations will appear here.
              </p>
            ) : (
              history.map((h, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setExpr(h.expr);
                    setResult(h.res);
                  }}
                  className="w-full rounded-lg border border-border p-2.5 text-left transition hover:bg-muted/50"
                >
                  <div className="truncate font-mono text-xs text-muted-foreground">
                    {h.expr}
                  </div>
                  <div className="font-mono text-sm font-bold text-foreground">
                    = {h.res}
                  </div>
                </button>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="scientific-calculator"
        title="How to Use the Online Scientific Calculator"
        steps={[
          "Tap buttons or type your math expression directly (e.g. sin(30) + log(100) + 2^3).",
          "Switch between DEG (Degrees) and RAD (Radians) for trigonometric functions.",
          "Click = Calculate or press Enter, and tap any History item to reuse it.",
        ]}
        faqs={[
          {
            question: "Is log base 10 or natural log?",
            answer:
              "log() calculates base-10 logarithm (log10), while ln() calculates natural logarithm (base e).",
          },
          {
            question: "Does it support factorials and powers?",
            answer:
              "Yes, use ! for factorial (e.g. 5!) and ^ for exponents (e.g. 2^10).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/equation-solver", label: "Equation Solver" },
          { href: "/tools/statistics-calculator", label: "Statistics Calculator" },
          { href: "/tools/unit-converter", label: "Science Unit Converter" },
        ]}
      />
    </div>
  );
}
