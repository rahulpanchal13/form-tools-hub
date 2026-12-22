"use client";

import { useEffect, useState } from "react";
import { CheckSquare, Plus, Printer, RotateCcw } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface DocItem {
  id: string;
  category: string;
  label: string;
  checked: boolean;
}

const DEFAULT_DOCS: DocItem[] = [
  { id: "app", category: "Application & ID", label: "Online Application Form Printout", checked: false },
  { id: "call", category: "Application & ID", label: "Call Letter / Admit Card", checked: false },
  { id: "fee", category: "Application & ID", label: "Exam Fee Payment Receipt / Challan", checked: false },
  { id: "aadhar", category: "Application & ID", label: "Aadhar Card / Photo ID Proof (Original + 2 Copies)", checked: false },
  { id: "photos", category: "Application & ID", label: "4–6 Recent Passport Size Photos", checked: false },
  { id: "10th", category: "Education", label: "10th (SSC) Marksheet & Passing Certificate", checked: false },
  { id: "12th", category: "Education", label: "12th (HSC) Marksheet & Passing Certificate", checked: false },
  { id: "lc", category: "Education", label: "School Leaving Certificate (LC) / Birth Certificate", checked: false },
  { id: "grad", category: "Education", label: "Graduation / Diploma All Sem Marksheets & Degree", checked: false },
  { id: "ccc", category: "Education", label: "CCC / Computer Certificate (If required)", checked: false },
  { id: "caste", category: "Category & Other", label: "Caste Certificate (SC / ST / OBC / SEBC)", checked: false },
  { id: "ncl", category: "Category & Other", label: "Non-Creamy Layer Certificate (Latest Valid)", checked: false },
  { id: "ews", category: "Category & Other", label: "EWS Eligibility Certificate (If applicable)", checked: false },
  { id: "domicile", category: "Category & Other", label: "Domicile / Residence Certificate", checked: false },
  { id: "noc", category: "Category & Other", label: "NOC (If already in Govt Service)", checked: false },
];

export default function DvChecklistPage() {
  const [items, setItems] = useState<DocItem[]>(DEFAULT_DOCS);
  const [customText, setCustomText] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("formseva_dv_checklist");
      if (saved) {
        const parsed = JSON.parse(saved) as DocItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setItems(parsed);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  function saveItems(next: DocItem[]) {
    setItems(next);
    try {
      localStorage.setItem("formseva_dv_checklist", JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  function toggleItem(id: string) {
    saveItems(items.map((it) => (it.id === id ? { ...it, checked: !it.checked } : it)));
  }

  function addCustomItem(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = customText.trim();
    if (!trimmed) return;
    saveItems([
      ...items,
      {
        id: `custom-${Date.now()}`,
        category: "Custom",
        label: trimmed,
        checked: false,
      },
    ]);
    setCustomText("");
  }

  const readyCount = items.filter((i) => i.checked).length;
  const percent = items.length > 0 ? Math.round((readyCount / items.length) * 100) : 0;
  const categories = Array.from(new Set(items.map((i) => i.category)));

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Document Verification (DV) Checklist
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Track your original documents + 2 self-attested photocopy sets before
            appearing for exam verification. Saved automatically in your browser.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => saveItems(DEFAULT_DOCS)}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </Button>
          <Button type="button" size="sm" onClick={() => window.print()}>
            <Printer className="h-3.5 w-3.5" />
            Print List
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      <Card>
        <CardContent className="space-y-2 p-5">
          <div className="flex items-center justify-between text-sm font-semibold">
            <span className="flex items-center gap-2 text-foreground">
              <CheckSquare className="h-4 w-4 text-primary" />
              Documents Ready
            </span>
            <Badge variant={percent === 100 ? "success" : "secondary"}>
              {readyCount} / {items.length} ({percent}%)
            </Badge>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-emerald-600 transition-all"
              style={{ width: `${percent}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Checklist Groups */}
      <div className="space-y-4">
        {categories.map((cat) => (
          <Card key={cat}>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{cat}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {items
                .filter((i) => i.category === cat)
                .map((item) => (
                  <label
                    key={item.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition ${
                      item.checked
                        ? "border-emerald-500/30 bg-emerald-500/10 text-muted-foreground line-through"
                        : "border-border bg-muted/30 text-foreground hover:bg-muted/60"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={item.checked}
                      onChange={() => toggleItem(item.id)}
                      className="h-4 w-4 cursor-pointer accent-emerald-600"
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Custom Document */}
      <Card className="no-print">
        <CardContent className="p-5">
          <form onSubmit={addCustomItem} className="flex gap-2">
            <Input
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Add any extra document (e.g. Experience Certificate)..."
            />
            <Button type="submit" variant="secondary">
              <Plus className="h-4 w-4" />
              Add
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="no-print">
        <AdSlot variant="banner" />
        <SeoContentSection
          toolId="dv-checklist"
          title="How to Prepare Your Document Verification File"
          steps={[
            "Tick each document above as you collect the original and 2 self-attested photocopies.",
            "Add any exam-specific document using the '+ Add' box at the bottom.",
            "Your progress stays saved automatically in your browser even if you close the tab.",
            "Click 'Print List' to keep a printed copy inside your document folder.",
          ]}
          faqs={[
            {
              question: "How many photocopy sets should I carry for DV?",
              answer:
                "Always carry all Original documents along with at least 2 self-attested photocopy sets and 4–6 passport size photos.",
            },
            {
              question: "Is my checklist saved if I refresh the page?",
              answer:
                "Yes, your ticks and custom items are stored locally in your browser's localStorage.",
            },
          ]}
          relatedLinks={[
            { href: "/tools/pdf-merger", label: "PDF Merger" },
            { href: "/tools/pdf-compressor", label: "PDF Compressor" },
            { href: "/tools/age-calculator", label: "Exam Age Calculator" },
          ]}
        />
      </div>
    </div>
  );
}
