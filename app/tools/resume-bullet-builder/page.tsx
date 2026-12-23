"use client";

import { useState } from "react";
import { Check, Copy, Sparkles } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const ACTION_VERBS = [
  "Engineered",
  "Developed",
  "Optimized",
  "Automated",
  "Designed",
  "Implemented",
  "Analyzed",
  "Led",
];

export default function ResumeBulletBuilderPage() {
  const [verb, setVerb] = useState("Engineered");
  const [what, setWhat] = useState("a responsive Student Attendance & Fee Tracker web app");
  const [tools, setTools] = useState("Next.js, TypeScript, and Tailwind CSS");
  const [impact, setImpact] = useState("reducing manual calculation time by 60% for 200+ classmates");
  const [copied, setCopied] = useState(false);

  const bullet = `• ${verb} ${what.trim()} using ${tools.trim()}, ${impact.trim()}.`;

  const copyBullet = async () => {
    try {
      await navigator.clipboard.writeText(bullet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Placement Resume Bullet Point &amp; Action Verb Builder
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Craft strong ATS-friendly resume bullets using the proven <span className="font-semibold">Action Verb + Project/Task + Tech Stack + Measurable Impact</span> formula.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="h-4 w-4 text-primary" />
            Build Your Resume Bullet
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">1. Pick a Strong Action Verb</label>
            <div className="flex flex-wrap gap-2">
              {ACTION_VERBS.map((v) => (
                <Button
                  key={v}
                  type="button"
                  size="sm"
                  variant={verb === v ? "default" : "outline"}
                  onClick={() => setVerb(v)}
                >
                  {v}
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">2. What did you build or achieve?</label>
            <Input value={what} onChange={(e) => setWhat(e.target.value)} />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">3. Tools, Languages, or Method Used</label>
            <Input value={tools} onChange={(e) => setTools(e.target.value)} />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">4. Measurable Result / Impact</label>
            <Input value={impact} onChange={(e) => setImpact(e.target.value)} />
          </div>

          <div className="rounded-xl border border-border bg-primary/10 p-4">
            <div className="mb-1 text-xs font-medium text-muted-foreground">ATS-Ready Resume Bullet</div>
            <p className="text-sm font-semibold text-foreground">{bullet}</p>
          </div>

          <Button type="button" onClick={copyBullet}>
            {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
            {copied ? "Copied Bullet" : "Copy Bullet Point"}
          </Button>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="resume-bullet-builder"
        title="How to Write Impactful Student Resume Bullets"
        steps={[
          "Choose a strong Action Verb (Engineered, Optimized, Automated, Led).",
          "Describe what you built, the tools/tech stack used, and a quantifiable result (e.g. % faster, users helped).",
          "Click Copy Bullet Point and paste directly into your Resume or Cover Letter.",
        ]}
        faqs={[
          {
            question: "Why do recruiters prefer Action Verb + Metric bullets?",
            answer:
              "ATS systems and hiring managers scan resumes in 6 seconds; concrete verbs and numbers prove real impact immediately.",
          },
          {
            question: "Where can I build my full resume PDF?",
            answer: "Use our Resume / Biodata Builder and Internship Cover Letter Maker.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/resume-builder", label: "Resume / Biodata Builder" },
          { href: "/tools/cover-letter-maker", label: "Internship Cover Letter" },
          { href: "/tools/dsa-complexity-guide", label: "DSA Big-O Complexity" },
        ]}
      />
    </div>
  );
}
