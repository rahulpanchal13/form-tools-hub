"use client";

import { useState } from "react";
import { Check, Copy, ListTree, Printer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function EssayOutlineBuilderPage() {
  const [topic, setTopic] = useState("Digital India & Role of Youth in Rural Innovation");
  const [hook, setHook] = useState(
    "Over 65% of India's population is under 35, making youth-led digital literacy the strongest driver of rural transformation."
  );
  const [point1, setPoint1] = useState(
    "1. E-Governance & Direct Access: Digital portals simplify scholarships, land records, and banking without middlemen."
  );
  const [point2, setPoint2] = useState(
    "2. EdTech & Skill Development: Low-cost internet brings STEM, coding, and competitive exam prep to tier-3 towns."
  );
  const [point3, setPoint3] = useState(
    "3. Agri-Tech & Local Startups: Student innovators are building weather, soil, and mandi-price apps for farmers."
  );
  const [conclusion, setConclusion] = useState(
    "Sustained investment in rural broadband and vernacular digital tools will convert India's demographic dividend into inclusive growth."
  );
  const [copied, setCopied] = useState(false);

  const outlineText = `TOPIC: ${topic}

1. INTRODUCTION & THESIS
${hook}

2. BODY PARAGRAPHS (KEY ARGUMENTS)
${point1}

${point2}

${point3}

3. CONCLUSION & TAKEAWAY
${conclusion}`;

  const copyOutline = async () => {
    try {
      await navigator.clipboard.writeText(outlineText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Essay &amp; Seminar Outline Builder
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Organize descriptive exam essays, English/Gujarati compositions, or college seminar talks into a clear 5-part structure.
          </p>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={copyOutline}>
            {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
            {copied ? "Copied" : "Copy Outline"}
          </Button>
          <Button type="button" onClick={() => window.print()}>
            <Printer className="mr-2 h-4 w-4" />
            Print / Save PDF
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="print:hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ListTree className="h-4 w-4 text-primary" />
              Structure Your Points
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input placeholder="Essay / Seminar Topic" value={topic} onChange={(e) => setTopic(e.target.value)} />
            <textarea
              rows={2}
              placeholder="Introduction / Hook"
              value={hook}
              onChange={(e) => setHook(e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
            <textarea
              rows={2}
              placeholder="Body Point 1"
              value={point1}
              onChange={(e) => setPoint1(e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
            <textarea
              rows={2}
              placeholder="Body Point 2"
              value={point2}
              onChange={(e) => setPoint2(e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
            <textarea
              rows={2}
              placeholder="Body Point 3"
              value={point3}
              onChange={(e) => setPoint3(e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
            <textarea
              rows={2}
              placeholder="Conclusion"
              value={conclusion}
              onChange={(e) => setConclusion(e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
          </CardContent>
        </Card>

        <div className="rounded-xl border border-border bg-card p-7 text-foreground shadow-sm print:border-none print:bg-white print:p-0 print:text-slate-900 print:shadow-none">
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-foreground/90 print:text-slate-800">
            {outlineText}
          </pre>
        </div>
      </div>

      <div className="print:hidden space-y-6">
        <AdSlot variant="banner" />
        <SeoContentSection
          toolId="essay-outline-builder"
          title="How to Structure an Essay or Seminar Outline"
          steps={[
            "Enter your Essay or Seminar Topic at the top.",
            "Write a strong Opening Hook/Thesis, 3 supporting Body Points with examples, and a crisp Conclusion.",
            "Click Copy Outline to paste into your document or Print / Save PDF for speaking notes.",
          ]}
          faqs={[
            {
              question: "Why use a 5-part essay outline?",
              answer:
                "Exam evaluators reward logical flow: clear introduction, 3 distinct evidence-backed arguments, and a forward-looking conclusion.",
            },
            {
              question: "Can I check speaking time for my seminar?",
              answer: "Yes, use our Seminar & Speech Timer tool after drafting your script.",
            },
          ]}
          relatedLinks={[
            { href: "/tools/speech-timer-calculator", label: "Seminar & Speech Timer" },
            { href: "/tools/readability-checker", label: "Essay Readability Checker" },
            { href: "/tools/word-counter", label: "Word & Character Counter" },
          ]}
        />
      </div>
    </div>
  );
}
