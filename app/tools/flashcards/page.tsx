"use client";

import { useEffect, useState } from "react";
import { Layers, Plus, RotateCw, CheckCircle2, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Flashcard {
  id: string;
  question: string;
  answer: string;
  mastered: boolean;
}

const DEFAULT_CARDS: Flashcard[] = [
  {
    id: "1",
    question: "Which Article of the Indian Constitution deals with Right to Equality?",
    answer: "Articles 14 to 18 of the Indian Constitution.",
    mastered: false,
  },
  {
    id: "2",
    question: "What is the time complexity of Binary Search?",
    answer: "O(log n) in the worst and average cases.",
    mastered: false,
  },
  {
    id: "3",
    question: "What is the SI unit of Electric Current?",
    answer: "Ampere (A).",
    mastered: false,
  },
];

const STORAGE_KEY = "formseva_flashcards_v1";

export default function FlashcardsPage() {
  const [cards, setCards] = useState<Flashcard[]>(DEFAULT_CARDS);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [newQ, setNewQ] = useState("");
  const [newA, setNewA] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Flashcard[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCards(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
    } catch {
      // ignore storage errors
    }
  }, [cards]);

  const safeIndex = cards.length > 0 ? Math.min(index, cards.length - 1) : 0;
  const current = cards[safeIndex];
  const masteredCount = cards.filter((c) => c.mastered).length;

  function addCard(e: React.FormEvent) {
    e.preventDefault();
    if (!newQ.trim() || !newA.trim()) return;
    const item: Flashcard = {
      id: String(Date.now()),
      question: newQ.trim(),
      answer: newA.trim(),
      mastered: false,
    };
    setCards((prev) => [...prev, item]);
    setNewQ("");
    setNewA("");
    setIndex(cards.length);
    setFlipped(false);
  }

  function toggleMastered() {
    if (!current) return;
    setCards((prev) =>
      prev.map((c, i) => (i === safeIndex ? { ...c, mastered: !c.mastered } : c))
    );
  }

  function deleteCurrent() {
    if (cards.length <= 1) return;
    setCards((prev) => prev.filter((_, i) => i !== safeIndex));
    setIndex((i) => Math.max(0, i - 1));
    setFlipped(false);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Study Flashcards &amp; Quick Revision Deck
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Create your own Question &amp; Answer flashcards for quick exam revision.
          Your cards are saved automatically in your browser.
        </p>
      </div>

      {current && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="flex items-center gap-2 text-base">
              <Layers className="h-4 w-4 text-primary" />
              Card {safeIndex + 1} of {cards.length}
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">
                Mastered: {masteredCount} / {cards.length}
              </Badge>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                disabled={cards.length <= 1}
                onClick={deleteCurrent}
                aria-label="Delete card"
              >
                <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="flex min-h-[190px] w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-primary/30 bg-muted/40 p-6 text-center transition hover:border-primary/60 hover:bg-muted/60"
            >
              <span className="mb-2 text-[11px] font-bold uppercase tracking-widest text-primary">
                {flipped ? "Answer (Tap to see Question)" : "Question (Tap to Flip)"}
              </span>
              <span className="text-lg font-semibold text-foreground sm:text-xl">
                {flipped ? current.answer : current.question}
              </span>
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setIndex((i) => (i - 1 + cards.length) % cards.length);
                    setFlipped(false);
                  }}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Prev
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setIndex((i) => (i + 1) % cards.length);
                    setFlipped(false);
                  }}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={() => setFlipped((f) => !f)}
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  Flip Card
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={current.mastered ? "default" : "outline"}
                  onClick={toggleMastered}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {current.mastered ? "Mastered" : "Mark Mastered"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Plus className="h-4 w-4 text-primary" />
            Add New Flashcard
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={addCard} className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="fc-q">Question / Term</Label>
              <Input
                id="fc-q"
                placeholder="e.g. Full form of HTTP?"
                value={newQ}
                onChange={(e) => setNewQ(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="fc-a">Answer / Definition</Label>
              <Input
                id="fc-a"
                placeholder="e.g. HyperText Transfer Protocol"
                value={newA}
                onChange={(e) => setNewA(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" disabled={!newQ.trim() || !newA.trim()}>
                <Plus className="h-4 w-4" />
                Add Flashcard to Deck
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="flashcards"
        title="How to Use Study Flashcards for Fast Exam Revision"
        steps={[
          "Tap the flashcard to flip between Question and Answer.",
          "Click Mark Mastered once you remember a topic well, and use Next/Prev to revise.",
          "Add your own formulas, GK facts, or viva questions below — everything stays saved in your browser.",
        ]}
        faqs={[
          {
            question: "Will my flashcards stay saved if I refresh the page?",
            answer:
              "Yes, all cards and mastered progress are saved locally in your browser's localStorage.",
          },
          {
            question: "Do I need to create an account?",
            answer:
              "No, FormSeva Hub requires zero login and works offline as an installed PWA.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/study-timer", label: "Study Timer" },
          { href: "/tools/exam-score", label: "Exam Score Calc" },
          { href: "/tools/timetable-maker", label: "Timetable Maker" },
        ]}
      />
    </div>
  );
}
