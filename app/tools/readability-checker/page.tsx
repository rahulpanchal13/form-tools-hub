"use client";

import { useMemo, useState } from "react";
import { BookOpenCheck } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

function countSyllables(word: string): number {
  const clean = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!clean) return 0;
  if (clean.length <= 3) return 1;
  const trimmed = clean.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "");
  const groups = trimmed.match(/[aeiouy]{1,2}/g);
  return Math.max(1, groups ? groups.length : 1);
}

const STOP_WORDS = new Set([
  "the", "and", "to", "of", "a", "in", "is", "it", "for", "on", "with", "as",
  "that", "this", "are", "was", "be", "by", "an", "or", "at", "from",
]);

export default function ReadabilityCheckerPage() {
  const [text, setText] = useState(
    "Education helps students develop critical thinking and practical problem solving skills. Clear writing makes essays and project reports easy to understand for teachers and examiners."
  );

  const stats = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/) : [];
    const sentences = text
      .split(/[.!?]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const wordCount = words.length;
    const sentenceCount = Math.max(1, sentences.length);
    const syllables = words.reduce((acc, w) => acc + countSyllables(w), 0);

    const avgSentenceLen = wordCount / sentenceCount;
    const avgSyllables = wordCount > 0 ? syllables / wordCount : 0;
    const flesch =
      wordCount > 0
        ? Math.min(
            100,
            Math.max(0, 206.835 - 1.015 * avgSentenceLen - 84.6 * avgSyllables)
          )
        : 0;

    let level = "Academic / Difficult";
    if (flesch >= 70) level = "Easy to Read";
    else if (flesch >= 50) level = "Standard / Clear";

    const freq = new Map<string, number>();
    for (const raw of words) {
      const w = raw.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (w.length < 3 || STOP_WORDS.has(w)) continue;
      freq.set(w, (freq.get(w) || 0) + 1);
    }
    const topRepeated = Array.from(freq.entries())
      .filter(([, count]) => count > 1)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    return {
      wordCount,
      sentenceCount: sentences.length,
      avgSentenceLen,
      flesch,
      level,
      topRepeated,
    };
  }, [text]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Essay Readability &amp; Repeated Words Checker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Check Flesch Reading Ease score, average sentence length, and repeated
          words in your essay, SOP, or college assignment locally.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <BookOpenCheck className="h-4 w-4 text-primary" />
            Paste Your Essay or Assignment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            rows={7}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your essay or SOP here..."
          />

          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <div className="text-xs text-muted-foreground">Readability Score</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                {stats.flesch.toFixed(1)}
              </div>
              <div className="text-[11px] text-muted-foreground">{stats.level}</div>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <div className="text-xs text-muted-foreground">Words</div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                {stats.wordCount}
              </div>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <div className="text-xs text-muted-foreground">Sentences</div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                {stats.sentenceCount}
              </div>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <div className="text-xs text-muted-foreground">Avg Words/Sentence</div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                {stats.avgSentenceLen.toFixed(1)}
              </div>
            </div>
          </div>

          {stats.topRepeated.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-muted-foreground">
                Most Repeated Words (Consider Varying)
              </div>
              <div className="flex flex-wrap gap-2">
                {stats.topRepeated.map(([word, count]) => (
                  <span
                    key={word}
                    className="rounded-md border border-border bg-muted/50 px-2.5 py-1 text-xs font-medium"
                  >
                    {word} ({count}×)
                  </span>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="readability-checker"
        title="How to Improve Essay Readability & Avoid Repetition"
        steps={[
          "Paste your essay, Statement of Purpose (SOP), or assignment text.",
          "Check your Flesch Reading Ease score (50–75 is ideal for clear college essays).",
          "Review the Most Repeated Words list to replace overused words.",
        ]}
        faqs={[
          {
            question: "What is a good Flesch Reading Ease score?",
            answer:
              "A score between 60 and 75 means your writing is clear, engaging, and easy to read.",
          },
          {
            question: "Is my essay stored anywhere?",
            answer:
              "No, all analysis runs locally inside your browser.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/word-counter", label: "Word & Essay Counter" },
          { href: "/tools/text-formatter", label: "Text Case Formatter" },
          { href: "/tools/citation-generator", label: "Citation Generator" },
        ]}
      />
    </div>
  );
}
