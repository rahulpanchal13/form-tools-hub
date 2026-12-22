"use client";

import { useMemo, useState } from "react";
import { BookMarked, Printer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface CheatItem {
  category: "Maths" | "Physics" | "CS & SQL" | "Shortcuts";
  title: string;
  formula: string;
}

const ITEMS: CheatItem[] = [
  { category: "Maths", title: "Quadratic Roots", formula: "x = (-b ± √(b² - 4ac)) / 2a" },
  { category: "Maths", title: "(a + b)² Identity", formula: "a² + 2ab + b²" },
  { category: "Maths", title: "Compound Interest", formula: "A = P(1 + r/100)ⁿ" },
  { category: "Maths", title: "Sphere Volume", formula: "V = (4/3)πr³" },
  { category: "Physics", title: "Newton's Second Law", formula: "F = m × a" },
  { category: "Physics", title: "Ohm's Law & Power", formula: "V = I × R  |  P = V × I" },
  { category: "Physics", title: "Kinetic Energy", formula: "KE = ½mv²" },
  { category: "Physics", title: "Speed of Light (c)", formula: "3 × 10⁸ m/s" },
  { category: "CS & SQL", title: "Binary Search Time", formula: "O(log n)" },
  { category: "CS & SQL", title: "SQL Filter & Sort", formula: "SELECT * FROM tbl WHERE ... ORDER BY col DESC;" },
  { category: "CS & SQL", title: "Git Commit & Push", formula: "git add . && git commit -m 'msg' && git push" },
  { category: "Shortcuts", title: "Copy / Paste / Undo", formula: "Ctrl+C / Ctrl+V / Ctrl+Z" },
  { category: "Shortcuts", title: "Find / Replace", formula: "Ctrl+F / Ctrl+H" },
  { category: "Shortcuts", title: "Save / Print PDF", formula: "Ctrl+S / Ctrl+P" },
];

export default function FormulaCheatsheetPage() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ITEMS.filter((item) => {
      const matchCat = cat === "All" || item.category === cat;
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.formula.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [query, cat]);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Quick Exam Formula &amp; Shortcut Cheat Sheet
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Search essential Maths formulas, Physics constants, CS/SQL commands,
            and Office keyboard shortcuts — or print as a quick revision sheet.
          </p>
        </div>
        <Button type="button" onClick={() => window.print()}>
          <Printer className="h-4 w-4" />
          Print / Save as PDF
        </Button>
      </div>

      <Card className="no-print">
        <CardContent className="flex flex-wrap items-center gap-3 p-4">
          <Input
            placeholder="Search formula, SQL, Ohm, Ctrl..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="max-w-xs"
          />
          <div className="flex flex-wrap gap-1.5">
            {["All", "Maths", "Physics", "CS & SQL", "Shortcuts"].map((c) => (
              <Button
                key={c}
                type="button"
                size="sm"
                variant={cat === c ? "default" : "outline"}
                onClick={() => setCat(c)}
              >
                {c}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <Card key={item.title}>
            <CardHeader className="pb-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-primary">
                {item.category}
              </div>
              <CardTitle className="flex items-center gap-1.5 text-sm">
                <BookMarked className="h-3.5 w-3.5 text-muted-foreground" />
                {item.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <code className="block rounded-md bg-muted/50 px-2.5 py-2 font-mono text-xs font-semibold text-foreground">
                {item.formula}
              </code>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="no-print space-y-6">
        <AdSlot variant="banner" />
        <SeoContentSection
          toolId="formula-cheatsheet"
          title="How to Use the Quick Exam Formula Cheat Sheet"
          steps={[
            "Filter by Maths, Physics, CS & SQL, or Shortcuts — or type in the search box.",
            "Review key formulas and commands right before your exam or viva.",
            "Click Print / Save as PDF to keep an offline copy.",
          ]}
          faqs={[
            {
              question: "Can I print this cheat sheet without search bars?",
              answer:
                "Yes, the search bar and print button are hidden automatically when printing.",
            },
            {
              question: "Does this work offline?",
              answer:
                "Yes, all formulas load locally in your browser.",
            },
          ]}
          relatedLinks={[
            { href: "/tools/scientific-calculator", label: "Scientific Calculator" },
            { href: "/tools/flashcards", label: "Study Flashcards" },
            { href: "/tools/study-planner", label: "Syllabus Tracker" },
          ]}
        />
      </div>
    </div>
  );
}
