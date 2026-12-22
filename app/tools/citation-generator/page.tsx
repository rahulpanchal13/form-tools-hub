"use client";

import { useMemo, useState } from "react";
import { BookOpen, Check, Copy } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type SourceType = "website" | "book" | "journal";

export default function CitationGeneratorPage() {
  const [sourceType, setSourceType] = useState<SourceType>("website");
  const [author, setAuthor] = useState("Author, A.");
  const [year, setYear] = useState("2026");
  const [title, setTitle] = useState("Introduction to Machine Learning Pipelines");
  const [publisher, setPublisher] = useState("IEEE Xplore / TechDocs");
  const [urlOrPages, setUrlOrPages] = useState("https://example.com/ml-pipelines");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const citations = useMemo(() => {
    const a = author.trim() || "Author";
    const y = year.trim() || "n.d.";
    const t = title.trim() || "Untitled";
    const p = publisher.trim() || "Publisher";
    const u = urlOrPages.trim();

    if (sourceType === "website") {
      return {
        APA: `${a} (${y}). ${t}. ${p}.${u ? ` ${u}` : ""}`,
        MLA: `${a} "${t}." ${p}, ${y}${u ? `, ${u}` : ""}.`,
        IEEE: `${a}, "${t}," ${p}, ${y}.${u ? ` [Online]. Available: ${u}` : ""}`,
      };
    }

    if (sourceType === "book") {
      return {
        APA: `${a} (${y}). ${t}. ${p}.${u ? ` (${u})` : ""}`,
        MLA: `${a} ${t}. ${p}, ${y}.`,
        IEEE: `${a}, ${t}. ${p}, ${y}${u ? `, ${u}` : ""}.`,
      };
    }

    // journal
    return {
      APA: `${a} (${y}). ${t}. ${p}${u ? `, ${u}` : ""}.`,
      MLA: `${a} "${t}." ${p}, ${y}${u ? `, ${u}` : ""}.`,
      IEEE: `${a}, "${t}," ${p}${u ? `, ${u}` : ""}, ${y}.`,
    };
  }, [sourceType, author, year, title, publisher, urlOrPages]);

  async function copyText(key: string, text: string) {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Project &amp; Report Citation Generator (APA / MLA / IEEE)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Instantly format clean bibliography references for your college project
          report, seminar, or research paper in APA, MLA, and IEEE styles.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            Source Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "website", label: "Website / Article" },
                { id: "book", label: "Book" },
                { id: "journal", label: "Research Paper / Journal" },
              ] as const
            ).map((item) => (
              <Button
                key={item.id}
                type="button"
                size="sm"
                variant={sourceType === item.id ? "default" : "outline"}
                onClick={() => setSourceType(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="cit-author">Author(s) (e.g. Author, A. B.)</Label>
              <Input
                id="cit-author"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="cit-year">Year</Label>
              <Input
                id="cit-year"
                value={year}
                onChange={(e) => setYear(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="cit-title">Title of Page / Book / Paper</Label>
            <Input
              id="cit-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="cit-pub">
                {sourceType === "website"
                  ? "Website / Organization Name"
                  : sourceType === "book"
                  ? "Publisher Name"
                  : "Journal / Conference Name"}
              </Label>
              <Input
                id="cit-pub"
                value={publisher}
                onChange={(e) => setPublisher(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="cit-url">
                {sourceType === "website"
                  ? "URL"
                  : sourceType === "book"
                  ? "Edition / Pages (Optional)"
                  : "Vol, Issue, Pages or DOI"}
              </Label>
              <Input
                id="cit-url"
                value={urlOrPages}
                onChange={(e) => setUrlOrPages(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {(Object.entries(citations) as [string, string][]).map(([style, text]) => (
          <Card key={style}>
            <CardContent className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-primary">
                  {style} Format
                </div>
                <p className="text-sm text-foreground break-words">{text}</p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                className="shrink-0"
                onClick={() => copyText(style, text)}
              >
                {copiedKey === style ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy {style}
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="citation-generator"
        title="How to Generate APA, MLA, and IEEE Citations"
        steps={[
          "Select your source type: Website, Book, or Research Paper / Journal.",
          "Enter Author name, Publication Year, Title, Publisher/Journal, and URL or DOI.",
          "Click Copy APA, Copy MLA, or Copy IEEE to paste directly into your project report.",
        ]}
        faqs={[
          {
            question: "Which citation style is best for Engineering / GTU projects?",
            answer:
              "IEEE style is the standard for Engineering, Computer Science, and GTU B.E./M.E. project reports.",
          },
          {
            question: "Which style is used for Arts, Commerce, and Humanities?",
            answer:
              "APA and MLA are most commonly used for Arts, Commerce, Management, and Social Science assignments.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/front-page-maker", label: "Assignment Front Page" },
          { href: "/tools/word-counter", label: "Word & Essay Counter" },
          { href: "/tools/pdf-merger", label: "PDF Merger" },
        ]}
      />
    </div>
  );
}
