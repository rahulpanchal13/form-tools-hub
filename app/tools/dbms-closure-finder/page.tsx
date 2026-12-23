"use client";

import { useMemo, useState } from "react";
import { Database } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function splitAttrs(s: string): string[] {
  return Array.from(
    new Set(
      s
        .toUpperCase()
        .replace(/[^A-Z]/g, "")
        .split("")
        .filter(Boolean)
    )
  );
}

export default function DbmsClosureFinderPage() {
  const [relationAttrs, setRelationAttrs] = useState("ABCDEF");
  const [fdsText, setFdsText] = useState("AB->C\nC->D\nD->E\nE->F");
  const [targetSet, setTargetSet] = useState("AB");

  const result = useMemo(() => {
    const allAttrs = splitAttrs(relationAttrs);
    const closure = new Set(splitAttrs(targetSet));

    const fds = fdsText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.includes("->"))
      .map((line) => {
        const [lhs, rhs] = line.split("->");
        return { lhs: splitAttrs(lhs), rhs: splitAttrs(rhs) };
      })
      .filter((fd) => fd.lhs.length > 0 && fd.rhs.length > 0);

    let changed = true;
    while (changed) {
      changed = false;
      for (const fd of fds) {
        if (fd.lhs.every((a) => closure.has(a))) {
          for (const b of fd.rhs) {
            if (!closure.has(b)) {
              closure.add(b);
              changed = true;
            }
          }
        }
      }
    }

    const closureArr = Array.from(closure).sort();
    const isSuperkey =
      allAttrs.length > 0 && allAttrs.every((a) => closure.has(a));

    return {
      closureStr: closureArr.join(", ") || "∅",
      isSuperkey,
      allAttrsCount: allAttrs.length,
      coveredCount: allAttrs.filter((a) => closure.has(a)).length,
    };
  }, [relationAttrs, fdsText, targetSet]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          DBMS Attribute Closure (X⁺) &amp; Superkey Finder
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter Relation attributes, Functional Dependencies (<span className="font-mono">A-&gt;B</span>), and target set <span className="font-mono">X</span> to compute <span className="font-mono">X⁺</span>.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Database className="h-4 w-4 text-primary" />
              Relation &amp; Functional Dependencies
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Relation R Attributes</label>
                <Input value={relationAttrs} onChange={(e) => setRelationAttrs(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Target Set X</label>
                <Input value={targetSet} onChange={(e) => setTargetSet(e.target.value)} />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Functional Dependencies (one per line)</label>
              <textarea
                rows={5}
                value={fdsText}
                onChange={(e) => setFdsText(e.target.value)}
                className="w-full rounded-lg border border-border bg-background p-2.5 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Closure Result</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Attribute Closure (X⁺)</div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-primary">
                {"{"}{result.closureStr}{"}"}
              </div>
            </div>
            <div
              className={`rounded-xl border p-4 ${
                result.isSuperkey
                  ? "border-emerald-500/40 bg-emerald-500/10"
                  : "border-amber-500/40 bg-amber-500/10"
              }`}
            >
              <div className="text-xs text-muted-foreground">Superkey Status</div>
              <div className="mt-1 text-lg font-bold">
                {result.isSuperkey
                  ? "YES — X is a Superkey of R"
                  : `NO — Covers ${result.coveredCount}/${result.allAttrsCount} attributes`}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="dbms-closure-finder"
        title="How to Compute Attribute Closure in DBMS"
        steps={[
          "List single-letter relation attributes (e.g., ABCDEF) and Functional Dependencies like AB->C.",
          "Enter the attribute set X to find X⁺ and verify whether X determines the full relation.",
        ]}
        faqs={[
          {
            question: "When is a Superkey also a Candidate Key?",
            answer: "A Superkey is a Candidate Key when no proper subset of it is also a Superkey.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/sql-formatter", label: "SQL Formatter & Beautifier" },
          { href: "/tools/set-theory-calculator", label: "Set Theory Calculator" },
        ]}
      />
    </div>
  );
}
