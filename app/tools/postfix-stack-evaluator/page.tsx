"use client";

import { useMemo, useState } from "react";
import { Layers } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface TraceStep {
  token: string;
  action: string;
  stackSnapshot: string;
}

export default function PostfixStackEvaluatorPage() {
  const [expr, setExpr] = useState("5 3 + 8 2 - *");

  const evalResult = useMemo(() => {
    const tokens = expr.trim().split(/\s+/).filter(Boolean);
    const stack: number[] = [];
    const steps: TraceStep[] = [];
    let error = "";

    for (const tok of tokens) {
      if (/^-?\d+(\.\d+)?$/.test(tok)) {
        const val = parseFloat(tok);
        stack.push(val);
        steps.push({ token: tok, action: `Push ${val}`, stackSnapshot: `[${stack.join(", ")}]` });
      } else if (["+", "-", "*", "/", "^"].includes(tok)) {
        if (stack.length < 2) {
          error = `Underflow at operator '${tok}'`;
          break;
        }
        const b = stack.pop()!;
        const a = stack.pop()!;
        const res =
          tok === "+"
            ? a + b
            : tok === "-"
            ? a - b
            : tok === "*"
            ? a * b
            : tok === "/"
            ? b !== 0
              ? a / b
              : NaN
            : Math.pow(a, b);
        stack.push(res);
        steps.push({
          token: tok,
          action: `${a} ${tok} ${b} = ${Number.isInteger(res) ? res : res.toFixed(3)}`,
          stackSnapshot: `[${stack.map((v) => (Number.isInteger(v) ? v : v.toFixed(2))).join(", ")}]`,
        });
      } else {
        error = `Unknown token '${tok}'`;
        break;
      }
    }

    const finalVal = !error && stack.length === 1 ? stack[0] : null;
    if (!error && stack.length !== 1 && tokens.length > 0) {
      error = "Invalid expression (stack did not reduce to 1 value)";
    }

    return {
      steps,
      error,
      finalVal: finalVal !== null ? (Number.isInteger(finalVal) ? String(finalVal) : finalVal.toFixed(4)) : "—",
    };
  }, [expr]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          DSA Postfix (RPN) Stack Evaluator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Trace space-separated Postfix expressions (<span className="font-mono">+ − * / ^</span>) with a step-by-step Stack log.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Layers className="h-4 w-4 text-primary" />
            Postfix Expression
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input className="font-mono" value={expr} onChange={(e) => setExpr(e.target.value)} />
          <div className="rounded-xl border border-border bg-primary/10 p-4">
            <div className="text-xs text-muted-foreground">Evaluated Result</div>
            <div className="mt-1 font-mono text-2xl font-extrabold text-primary">{evalResult.finalVal}</div>
            {evalResult.error && <div className="mt-1 text-xs text-rose-600">{evalResult.error}</div>}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="py-2 pr-3">Token</th>
                  <th className="py-2 pr-3">Operation</th>
                  <th className="py-2">Stack</th>
                </tr>
              </thead>
              <tbody>
                {evalResult.steps.map((s, idx) => (
                  <tr key={idx} className="border-b border-border/50 font-mono text-xs">
                    <td className="py-1.5 pr-3 font-bold text-primary">{s.token}</td>
                    <td className="py-1.5 pr-3">{s.action}</td>
                    <td className="py-1.5 text-muted-foreground">{s.stackSnapshot}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="postfix-stack-evaluator"
        title="How Stack Evaluates Postfix Expressions"
        steps={[
          "Scan left to right: push operands onto the stack.",
          "On encountering an operator, pop top two operands (second popped is left operand), apply operator, and push result.",
        ]}
        faqs={[
          {
            question: "Why use space-separated tokens?",
            answer: "Spaces allow multi-digit and negative numbers like 12 or -4 without ambiguity.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/dsa-complexity-guide", label: "DSA Time & Space Complexity Guide" },
          { href: "/tools/bigo-tle-estimator", label: "CP Big-O TLE Estimator" },
        ]}
      />
    </div>
  );
}
