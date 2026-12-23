"use client";

import { useMemo, useState } from "react";
import { FileText } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function EssayWordBudgetPlannerPage() {
  const [totalWords, setTotalWords] = useState("1200");
  const [bodyParas, setBodyParas] = useState("5");

  const plan = useMemo(() => {
    const total = Math.max(100, parseInt(totalWords, 10) || 1000);
    const bodies = Math.min(12, Math.max(1, parseInt(bodyParas, 10) || 5));

    const intro = Math.round(total * 0.12);
    const conclusion = Math.round(total * 0.13);
    const bodyTotal = total - intro - conclusion;
    const perBody = Math.round(bodyTotal / bodies);

    return {
      intro,
      conclusion,
      bodyTotal,
      perBody,
      estPages: (total / 250).toFixed(1),
    };
  }, [totalWords, bodyParas]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          UPSC &amp; Essay Word-Budget Section Planner
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Allocate your essay word limit cleanly across Introduction, Body Paragraphs, and Conclusion.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FileText className="h-4 w-4 text-primary" />
            Target Word Limit &amp; Paragraphs
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Total Target Words</label>
            <Input type="number" min={100} step="50" value={totalWords} onChange={(e) => setTotalWords(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Number of Body Paragraphs</label>
            <Input type="number" min={1} max={12} value={bodyParas} onChange={(e) => setBodyParas(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Introduction (12%)</div>
          <div className="text-2xl font-extrabold text-primary">{plan.intro} words</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Each Body Para ({bodyParas}×)</div>
          <div className="text-2xl font-extrabold text-foreground">~{plan.perBody} words</div>
          <div className="text-[11px] text-muted-foreground">Total Body: {plan.bodyTotal}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Conclusion (13%)</div>
          <div className="text-2xl font-extrabold text-foreground">{plan.conclusion} words</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Approx Handwritten Pages</div>
          <div className="text-2xl font-extrabold text-foreground">~{plan.estPages}</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="essay-word-budget-planner"
        title="How to Structure Long-Form Exam Essays"
        steps={[
          "Enter your target word count (e.g. 1000–1200 for UPSC Mains) and desired body paragraphs.",
          "Keep Introduction + Conclusion around 25% combined and dedicate 75% to structured body arguments.",
        ]}
        faqs={[
          {
            question: "How many handwritten words fit on one A4 page?",
            answer: "Typically 220 to 260 words depending on handwriting size.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/essay-outline-builder", label: "Essay & Assignment Outline Builder" },
          { href: "/tools/word-counter", label: "Word & Character Counter" },
        ]}
      />
    </div>
  );
}
