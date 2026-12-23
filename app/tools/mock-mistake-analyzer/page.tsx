"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type MistakeType = "Silly" | "Conceptual" | "Formula" | "Time";

interface MistakeEntry {
  id: string;
  topic: string;
  type: MistakeType;
  marksLost: number;
}

const STORAGE_KEY = "formseva_mock_mistakes_v1";

const DEFAULT_DATA: MistakeEntry[] = [
  { id: "1", topic: "Electrostatics Sign Error", type: "Silly", marksLost: 5 },
  { id: "2", topic: "Thermodynamics ΔU vs Q", type: "Conceptual", marksLost: 4 },
];

export default function MockMistakeAnalyzerPage() {
  const [entries, setEntries] = useState<MistakeEntry[]>(DEFAULT_DATA);
  const [topic, setTopic] = useState("");
  const [type, setType] = useState<MistakeType>("Silly");
  const [marksLost, setMarksLost] = useState("4");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setEntries(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // ignore
    }
  }, [entries]);

  const addEntry = () => {
    if (!topic.trim()) return;
    setEntries((prev) => [
      {
        id: String(Date.now()),
        topic: topic.trim(),
        type,
        marksLost: Math.max(0, parseFloat(marksLost) || 0),
      },
      ...prev,
    ]);
    setTopic("");
  };

  const summary = useMemo(() => {
    const byType: Record<MistakeType, number> = {
      Silly: 0,
      Conceptual: 0,
      Formula: 0,
      Time: 0,
    };
    entries.forEach((e) => {
      byType[e.type] += e.marksLost;
    });
    const total = Object.values(byType).reduce((a, b) => a + b, 0);
    return { byType, total };
  }, [entries]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Mock Test Mistake Analyzer
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Categorize lost marks into Silly, Conceptual, Formula, or Time errors. Saved locally in your browser.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div className="rounded-xl border border-border bg-primary/10 p-3">
          <div className="text-xs text-muted-foreground">Total Marks Lost</div>
          <div className="text-2xl font-extrabold text-primary">{summary.total}</div>
        </div>
        {(["Silly", "Conceptual", "Formula", "Time"] as MistakeType[]).map((t) => (
          <div key={t} className="rounded-xl border border-border bg-muted/30 p-3">
            <div className="text-xs text-muted-foreground">{t}</div>
            <div className="text-2xl font-extrabold text-foreground">{summary.byType[t]}</div>
          </div>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <AlertTriangle className="h-4 w-4 text-primary" />
            Log Mistake
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2 sm:grid-cols-12">
          <Input
            className="sm:col-span-5"
            placeholder="Question / Topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value as MistakeType)}
            className="sm:col-span-3 rounded-md border border-border bg-background px-3 py-2 text-sm"
          >
            <option value="Silly">Silly Error</option>
            <option value="Conceptual">Conceptual Gap</option>
            <option value="Formula">Forgot Formula</option>
            <option value="Time">Time Pressure</option>
          </select>
          <Input
            className="sm:col-span-2"
            type="number"
            min={0}
            value={marksLost}
            onChange={(e) => setMarksLost(e.target.value)}
            placeholder="Marks"
          />
          <Button className="sm:col-span-2 gap-1" onClick={addEntry}>
            <Plus className="h-4 w-4" /> Log
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-2">
        {entries.map((e) => (
          <div
            key={e.id}
            className="flex items-center justify-between rounded-xl border border-border bg-card p-3 text-sm"
          >
            <div>
              <div className="font-semibold text-foreground">{e.topic}</div>
              <div className="text-xs text-muted-foreground">
                {e.type} • −{e.marksLost} marks
              </div>
            </div>
            <Button
              size="icon"
              variant="ghost"
              className="text-destructive"
              onClick={() => setEntries((prev) => prev.filter((x) => x.id !== e.id))}
              aria-label="Remove mistake"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="mock-mistake-analyzer"
        title="How to Reduce Negative Marks in Mock Tests"
        steps={[
          "After every mock test, log wrong or skipped questions with their root cause and marks lost.",
          "Eliminating Silly and Formula mistakes gives the fastest score boost before your next attempt.",
        ]}
        faqs={[
          {
            question: "Does this require login?",
            answer: "No, all mistake logs stay offline in your browser's localStorage.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/negative-marking-calculator", label: "Negative Marking Score Calculator" },
          { href: "/tools/topic-confidence-tracker", label: "Topic Confidence Matrix" },
        ]}
      />
    </div>
  );
}
