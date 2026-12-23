"use client";

import { useEffect, useState } from "react";
import { Bookmark, Check, Copy, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface BookmarkItem {
  id: string;
  source: string;
  page: string;
  quote: string;
}

const STORAGE_KEY = "formseva_reading_bookmarks_v1";

const DEFAULT_BOOKMARKS: BookmarkItem[] = [
  {
    id: "bm1",
    source: "Operating System Concepts (Silberschatz)",
    page: "p. 204",
    quote: "A process is a program in execution; threads within a process share code and data.",
  },
  {
    id: "bm2",
    source: "Introduction to Algorithms (CLRS)",
    page: "p. 171",
    quote: "Quicksort has O(n log n) expected running time with small constant factors.",
  },
];

export default function ReadingBookmarksPage() {
  const [items, setItems] = useState<BookmarkItem[]>(DEFAULT_BOOKMARKS);
  const [source, setSource] = useState("");
  const [page, setPage] = useState("");
  const [quote, setQuote] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setItems(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const persist = (next: BookmarkItem[]) => {
    setItems(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const addItem = () => {
    if (!source.trim() || !quote.trim()) return;
    persist([
      ...items,
      {
        id: `bm-${Date.now()}`,
        source: source.trim(),
        page: page.trim() || "p. 1",
        quote: quote.trim(),
      },
    ]);
    setSource("");
    setPage("");
    setQuote("");
  };

  const removeItem = (id: string) => {
    persist(items.filter((i) => i.id !== id));
  };

  const copyAll = async () => {
    const text = items.map((i) => `[${i.source}, ${i.page}]\n"${i.quote}"`).join("\n\n");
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
            Thesis &amp; Book Page Quote Bookmarks
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Save textbook page numbers, key quotes, and research paper references locally in your browser for assignments and dissertations.
          </p>
        </div>
        <Button type="button" variant="outline" onClick={copyAll}>
          {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
          {copied ? "Copied All" : "Copy All Notes"}
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Bookmark className="h-4 w-4 text-primary" />
            Add Page Reference &amp; Quote
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-4">
            <Input
              placeholder="Book / Paper Title"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="sm:col-span-3"
            />
            <Input
              placeholder="Page (e.g. p. 42)"
              value={page}
              onChange={(e) => setPage(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Key Quote or Summary..."
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
            />
            <Button type="button" onClick={addItem} className="shrink-0">
              <Plus className="mr-1 h-4 w-4" />
              Save
            </Button>
          </div>

          <div className="space-y-2.5 pt-2">
            {items.map((it) => (
              <div
                key={it.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-border bg-muted/20 p-4"
              >
                <div className="space-y-1">
                  <div className="text-xs font-bold text-primary">
                    {it.source} • <span className="font-mono">{it.page}</span>
                  </div>
                  <p className="text-sm text-foreground">&ldquo;{it.quote}&rdquo;</p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeItem(it.id)}
                  aria-label="Delete bookmark"
                >
                  <Trash2 className="h-4 w-4 text-muted-foreground" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="reading-bookmarks"
        title="How to Save Book & Thesis Page References"
        steps={[
          "Enter the Book or Research Paper Title and exact Page Number.",
          "Paste the important quote or key point and click Save.",
          "Click Copy All Notes whenever you are ready to cite them in your report.",
        ]}
        faqs={[
          {
            question: "Are my saved quotes stored privately?",
            answer: "Yes, everything is saved locally in your browser's localStorage.",
          },
          {
            question: "Need formatted APA/IEEE citations?",
            answer: "Use our APA/IEEE/MLA Citation Generator tool.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/citation-generator", label: "APA / IEEE Citation Gen" },
          { href: "/tools/essay-outline-builder", label: "Essay & Seminar Outline" },
          { href: "/tools/reading-time-calculator", label: "Book Reading Time Estimator" },
        ]}
      />
    </div>
  );
}
