"use client";

import { useMemo, useState } from "react";
import { Binary } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function evalBoolean(expr: string, env: Record<string, boolean>): boolean {
  const normalized = expr
    .toUpperCase()
    .replace(/\bAND\b/g, "&")
    .replace(/&&/g, "&")
    .replace(/\*/g, "&")
    .replace(/\bOR\b/g, "|")
    .replace(/\|\|/g, "|")
    .replace(/\+/g, "|")
    .replace(/\bXOR\b/g, "^")
    .replace(/\bNOT\b/g, "!")
    .replace(/~/g, "!")
    .replace(/\s+/g, "");

  let pos = 0;
  function peek() {
    return normalized[pos] || "";
  }
  function consume() {
    return normalized[pos++];
  }

  function parseOr(): boolean {
    let val = parseXor();
    while (peek() === "|") {
      consume();
      const rhs = parseXor();
      val = val || rhs;
    }
    return val;
  }

  function parseXor(): boolean {
    let val = parseAnd();
    while (peek() === "^") {
      consume();
      const rhs = parseAnd();
      val = val !== rhs;
    }
    return val;
  }

  function parseAnd(): boolean {
    let val = parseNot();
    while (peek() === "&") {
      consume();
      const rhs = parseNot();
      val = val && rhs;
    }
    return val;
  }

  function parseNot(): boolean {
    if (peek() === "!") {
      consume();
      return !parseNot();
    }
    return parseAtom();
  }

  function parseAtom(): boolean {
    const ch = peek();
    if (ch === "(") {
      consume();
      const val = parseOr();
      if (peek() === ")") consume();
      return val;
    }
    if (ch === "0") {
      consume();
      return false;
    }
    if (ch === "1") {
      consume();
      return true;
    }
    if (ch in env) {
      consume();
      return env[ch];
    }
    throw new Error("Invalid token");
  }

  if (!normalized) throw new Error("Empty expression");
  const out = parseOr();
  if (pos !== normalized.length) throw new Error("Syntax error");
  return out;
}

export default function TruthTablePage() {
  const [expr, setExpr] = useState("(A AND B) OR (NOT C)");

  const table = useMemo(() => {
    const upper = expr.toUpperCase();
    const vars: string[] = [];
    if (/\bA\b/.test(upper)) vars.push("A");
    if (/\bB\b/.test(upper)) vars.push("B");
    if (/\bC\b/.test(upper)) vars.push("C");
    if (vars.length === 0) vars.push("A", "B");

    const rows: { inputs: number[]; output: number }[] = [];
    const total = Math.pow(2, vars.length);
    try {
      for (let mask = 0; mask < total; mask++) {
        const env: Record<string, boolean> = { A: false, B: false, C: false };
        const inputs: number[] = [];
        for (let i = 0; i < vars.length; i++) {
          const bit = (mask >> (vars.length - 1 - i)) & 1;
          env[vars[i]] = bit === 1;
          inputs.push(bit);
        }
        const out = evalBoolean(expr, env) ? 1 : 0;
        rows.push({ inputs, output: out });
      }
      return { vars, rows, error: null };
    } catch {
      return {
        vars,
        rows: [],
        error: "Invalid expression. Use A, B, C with AND, OR, XOR, NOT, and ( ).",
      };
    }
  }, [expr]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Boolean Truth Table Generator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Generate truth tables for 2-variable and 3-variable Boolean logic
          expressions using A, B, C and AND, OR, XOR, NOT operators.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Binary className="h-4 w-4 text-primary" />
            Boolean Expression
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="tt-expr">
              Expression (e.g. (A AND B) OR (NOT C), A XOR B)
            </Label>
            <Input
              id="tt-expr"
              value={expr}
              onChange={(e) => setExpr(e.target.value)}
              className="font-mono"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              "A AND B",
              "A OR B",
              "A XOR B",
              "NOT (A AND B)",
              "(A AND B) OR (NOT C)",
            ].map((preset) => (
              <Button
                key={preset}
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setExpr(preset)}
              >
                {preset}
              </Button>
            ))}
          </div>

          {table.error ? (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              {table.error}
            </p>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-center font-mono text-sm">
                <thead className="bg-muted/60">
                  <tr>
                    {table.vars.map((v) => (
                      <th key={v} className="border-b border-border px-4 py-2">
                        {v}
                      </th>
                    ))}
                    <th className="border-b border-border px-4 py-2 text-primary">
                      Output
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((r, idx) => (
                    <tr key={idx} className="border-b border-border last:border-0">
                      {r.inputs.map((bit, j) => (
                        <td key={j} className="px-4 py-2">
                          {bit}
                        </td>
                      ))}
                      <td
                        className={`px-4 py-2 font-bold ${
                          r.output === 1
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-muted-foreground"
                        }`}
                      >
                        {r.output}
                      </td>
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
        toolId="truth-table"
        title="How to Generate a Boolean Truth Table"
        steps={[
          "Enter a Boolean expression using variables A, B, C and operators AND, OR, XOR, NOT (or &, |, ^, !).",
          "Use parentheses ( ) for grouping sub-expressions.",
          "View the complete 0/1 Truth Table immediately.",
        ]}
        faqs={[
          {
            question: "Which operator symbols are supported?",
            answer:
              "You can type words (AND, OR, XOR, NOT) or symbols (&, |, ^, !, +, *).",
          },
          {
            question: "How many variables are supported?",
            answer:
              "It supports up to 3 variables (A, B, C) with all 8 combinations.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/base-converter", label: "Binary / Hex Converter" },
          { href: "/tools/ascii-converter", label: "ASCII & Binary Text" },
          { href: "/tools/scientific-calculator", label: "Scientific Calculator" },
        ]}
      />
    </div>
  );
}
