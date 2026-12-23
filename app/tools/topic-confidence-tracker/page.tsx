"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type ConfidenceLevel = "Weak" | "Medium" | "Strong";

interface TopicItem {
  id: string;
  subject: string;
  topic: string;
  level: ConfidenceLevel;
}

const STORAGE_KEY = "formseva_topic_confidence_v1";

const DEFAULT_TOPICS: TopicItem[] = [
  { id: "1", subject: "Physics", topic: "Rotational Motion", level: "Weak" },
  { id: "2", subject: "Chemistry", topic: "Chemical Equilibrium", level: "Medium" },
  { id: "3", subject: "Maths", topic: "Definite Integration", level: "Strong" },
];

export default function TopicConfidenceTrackerPage() {
  const [items, setItems] = useState<TopicItem[]>(DEFAULT_TOPICS);
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [filter, setFilter] = useState<"All" | ConfidenceLevel>("All");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setItems(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  const addTopic = () => {
    if (!topic.trim()) return;
    setItems((prev) => [
      {
        id: String(Date.now()),
        subject: subject.trim() || "General",
        topic: topic.trim(),
        level: "Weak",
      },
      ...prev,
    ]);
    setTopic("");
  };

  const setLevel = (id: string, level: ConfidenceLevel) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, level } : it)));
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  const counts = useMemo(() => {
    const weak = items.filter((i) => i.level === "Weak").length;
    const medium = items.filter((i) => i.level === "Medium").length;
    const strong = items.filter((i) => i.level === "Strong").length;
    return { weak, medium, strong, total: items.length };
  }, [items]);

  const visibleItems = useMemo(
    () => (filter === "All" ? items : items.filter((i) => i.level === filter)),
    [items, filter]
  );

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Topic Confidence Matrix (Weak / Medium / Strong)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Tag chapters as Weak, Medium, or Strong to prioritize revision. Saved offline in your browser.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4">
          <div className="text-xs text-muted-foreground">Weak (Priority)</div>
          <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">{counts.weak}</div>
        </div>
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
          <div className="text-xs text-muted-foreground">Medium</div>
          <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">{counts.medium}</div>
        </div>
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
          <div className="text-xs text-muted-foreground">Strong</div>
          <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">{counts.strong}</div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            Add Chapter / Topic
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2 sm:grid-cols-12">
          <Input
            className="sm:col-span-4"
            placeholder="Subject (e.g. Physics)"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
          <Input
            className="sm:col-span-6"
            placeholder="Chapter or Topic Name"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTopic()}
          />
          <Button className="sm:col-span-2 gap-1" onClick={addTopic}>
            <Plus className="h-4 w-4" /> Add
          </Button>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-2">
        {(["All", "Weak", "Medium", "Strong"] as const).map((f) => (
          <Button
            key={f}
            size="sm"
            variant={filter === f ? "default" : "outline"}
            onClick={() => setFilter(f)}
          >
            {f}
          </Button>
        ))}
      </div>

      <div className="space-y-2">
        {visibleItems.map((it) => (
          <div
            key={it.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-3"
          >
            <div>
              <div className="text-xs font-medium text-muted-foreground">{it.subject}</div>
              <div className="font-semibold text-foreground">{it.topic}</div>
            </div>
            <div className="flex items-center gap-1.5">
              {(["Weak", "Medium", "Strong"] as ConfidenceLevel[]).map((lvl) => (
                <Button
                  key={lvl}
                  size="sm"
                  variant={it.level === lvl ? "default" : "outline"}
                  onClick={() => setLevel(it.id, lvl)}
                >
                  {lvl}
                </Button>
              ))}
              <Button
                size="icon"
                variant="ghost"
                className="text-destructive"
                onClick={() => removeItem(it.id)}
                aria-label="Delete topic"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="topic-confidence-tracker"
        title="How to Prioritize Exam Revision with Confidence Matrix"
        steps={[
          "Add each syllabus chapter and tag your current preparation as Weak, Medium, or Strong.",
          "Filter by Weak before mock tests so you spend time where marks improve fastest.",
        ]}
        faqs={[
          {
            question: "Where is my topic list stored?",
            answer: "Everything is stored locally in your browser's localStorage with zero account or server upload.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/study-planner-pomodoro", label: "Study Planner & Pomodoro Timer" },
          { href: "/tools/exam-scratchpad", label: "Offline Study Scratchpad" },
        ]}
      />
    </div>
  );
}
