"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Eraser } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function WordCounterPage() {
  const [text, setText] = useState("");
  const [charLimit, setCharLimit] = useState<number>(200);
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const charsWithSpaces = text.length;
    const charsNoSpaces = text.replace(/\s/g, "").length;
    const lines = text ? text.split(/\r\n|\r|\n/).length : 0;
    return { words, charsWithSpaces, charsNoSpaces, lines };
  }, [text]);

  function toTitleCase(str: string) {
    return str.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
  }

  async function handleCopy() {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  }

  const overLimit = charLimit > 0 && stats.charsWithSpaces > charLimit;

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Word, Character &amp; Case Counter
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Check exact word and character limits for exam forms &amp; essays, or convert
          text to UPPERCASE, lowercase, or Title Case in 1 click.
        </p>
      </div>

      <Card>
        <CardContent className="space-y-5 p-6">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase text-muted-foreground">
                Words
              </p>
              <p className="mt-0.5 text-2xl font-bold text-primary">{stats.words}</p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase text-muted-foreground">
                Characters
              </p>
              <p
                className={`mt-0.5 text-2xl font-bold ${
                  overLimit ? "text-destructive dark:text-red-400" : "text-foreground"
                }`}
              >
                {stats.charsWithSpaces}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase text-muted-foreground">
                No Spaces
              </p>
              <p className="mt-0.5 text-2xl font-bold text-foreground">
                {stats.charsNoSpaces}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase text-muted-foreground">
                Lines
              </p>
              <p className="mt-0.5 text-2xl font-bold text-foreground">{stats.lines}</p>
            </div>
          </div>

          <Textarea
            rows={7}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste or type your address, essay, or form text here..."
            className="text-sm leading-relaxed"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setText((t) => t.toUpperCase())}
              >
                UPPERCASE
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setText((t) => t.toLowerCase())}
              >
                lowercase
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setText((t) => toTitleCase(t))}
              >
                Title Case
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setText((t) => t.replace(/\s+/g, " ").trim())}
              >
                Clean Spaces
              </Button>
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={handleCopy}
                disabled={!text}
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy"}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setText("")}
                disabled={!text}
              >
                <Eraser className="h-3.5 w-3.5" />
                Clear
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-muted/40 px-4 py-2.5">
            <Label className="shrink-0">Form Character Limit:</Label>
            <Input
              type="number"
              min={0}
              value={charLimit}
              onChange={(e) => setCharLimit(Math.max(0, Number(e.target.value) || 0))}
              className="h-8 w-24 text-xs"
            />
            <span
              className={`text-xs font-semibold ${
                overLimit
                  ? "text-destructive dark:text-red-400"
                  : "text-emerald-600 dark:text-emerald-400"
              }`}
            >
              {overLimit
                ? `Over limit by ${stats.charsWithSpaces - charLimit} chars`
                : `${Math.max(0, charLimit - stats.charsWithSpaces)} chars remaining`}
            </span>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="word-counter"
        title="How to Check Form Character Limits & Convert Text Case"
        steps={[
          "Paste or type your text (address, essay, or bio) into the text box above.",
          "Check Words, Characters, and Lines updating live.",
          "Use UPPERCASE, lowercase, Title Case, or Clean Spaces to format text for government portals.",
          "Set your Form Character Limit (e.g. 200 chars) to make sure it fits before pasting.",
        ]}
        faqs={[
          {
            question: "Does this count characters with spaces?",
            answer:
              "Yes, 'Characters' shows total characters including spaces (used by most govt portals), while 'No Spaces' excludes spaces.",
          },
          {
            question: "Does it work with Gujarati and Hindi text?",
            answer:
              "Yes! You can paste English, Gujarati, or Hindi text to count words and characters.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/biodata-maker", label: "Biodata PDF Maker" },
          { href: "/tools/typing-test", label: "Typing Speed Test" },
          { href: "/tools/date-on-photo", label: "Name & Date on Photo" },
        ]}
      />
    </div>
  );
}
