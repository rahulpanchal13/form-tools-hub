"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Eraser, StickyNote } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const STORAGE_KEY = "formseva_exam_scratchpad_v1";

export default function ExamScratchpadPage() {
  const [text, setText] = useState(
    "Rough Work / Quick Formulas:\n• sin(30°) = 0.5, cos(30°) = 0.866\n• R = 8.314 J/(mol·K) = 0.0821 L·atm/(mol·K)\n• 1 eV = 1.602 × 10^-19 J\n"
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved !== null) setText(saved);
    } catch {
      // ignore
    }
  }, []);

  const updateText = (val: string) => {
    setText(val);
    try {
      localStorage.setItem(STORAGE_KEY, val);
    } catch {
      // ignore
    }
  };

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Offline Study Scratchpad &amp; Rough Notes
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Jot down rough numerical steps, formulas, or quick revision points. Auto-saved locally in your browser.
          </p>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={copyText}>
            {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
            {copied ? "Copied" : "Copy"}
          </Button>
          <Button type="button" variant="outline" onClick={() => updateText("")}>
            <Eraser className="mr-2 h-4 w-4" />
            Clear
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-base">
            <span className="flex items-center gap-2">
              <StickyNote className="h-4 w-4 text-primary" />
              Rough Pad
            </span>
            <span className="text-xs font-normal text-muted-foreground">
              {text.length} chars • {text.trim() ? text.trim().split(/\s+/).length : 0} words
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <textarea
            rows={14}
            value={text}
            onChange={(e) => updateText(e.target.value)}
            placeholder="Start typing rough calculations or notes..."
            className="w-full rounded-lg border border-input bg-background p-4 font-mono text-sm leading-relaxed"
          />
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="exam-scratchpad"
        title="How to Use the Offline Study Scratchpad"
        steps={[
          "Type rough calculations, formulas, or lecture notes in the pad.",
          "Everything auto-saves instantly in your browser's localStorage.",
          "Use Copy or Clear anytime without affecting any other tool.",
        ]}
        faqs={[
          { question: "Will my rough notes stay if I close the tab?", answer: "Yes, they persist in localStorage until you click Clear." },
        ]}
        relatedLinks={[
          { href: "/tools/scientific-calculator", label: "Scientific Calculator" },
          { href: "/tools/revision-sheet-maker", label: "Cornell Notes & Sheet Maker" },
        ]}
      />
    </div>
  );
}
