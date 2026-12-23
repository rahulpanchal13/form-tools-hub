"use client";

import { useEffect, useState } from "react";
import { Mic, RotateCcw, Shuffle } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const DEFAULT_QUESTIONS = `What is the difference between Process and Thread?
Explain Virtual Memory and Paging in Operating Systems.
What are the 4 ACID properties of a Database Transaction?
Differentiate between TCP and UDP with real examples.
What is Deadlock and what are Coffman's 4 conditions?
Explain Polymorphism vs Inheritance in OOP.`;

export default function VivaPrepSpinnerPage() {
  const [rawQuestions, setRawQuestions] = useState(DEFAULT_QUESTIONS);
  const [currentQ, setCurrentQ] = useState<string>("Click 'Pick Random Question' to start your viva mock!");
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || secondsLeft <= 0) {
      if (secondsLeft === 0) setRunning(false);
      return;
    }
    const id = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [running, secondsLeft]);

  const pickRandom = () => {
    const list = rawQuestions
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    if (list.length === 0) return;
    const picked = list[Math.floor(Math.random() * list.length)];
    setCurrentQ(picked);
    setSecondsLeft(30);
    setRunning(true);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Lab Viva &amp; Oral Mock Question Picker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Paste your practical viva or seminar questions (one per line) and practice answering a random question within 30 seconds.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between gap-2 text-base">
            <span className="flex items-center gap-2">
              <Mic className="h-4 w-4 text-primary" />
              Live Viva Prompt
            </span>
            <span
              className={`rounded-full px-3 py-1 font-mono text-xs font-bold ${
                secondsLeft <= 5 ? "bg-destructive/15 text-destructive" : "bg-primary/10 text-primary"
              }`}
            >
              {secondsLeft}s
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-xl border border-border bg-muted/30 p-6 text-center">
            <p className="text-lg font-bold text-foreground">{currentQ}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button type="button" onClick={pickRandom}>
              <Shuffle className="mr-2 h-4 w-4" />
              Pick Random Question
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setSecondsLeft(30);
                setRunning(false);
              }}
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset Timer
            </Button>
          </div>

          <div className="space-y-1.5 pt-2">
            <label className="text-xs font-medium text-muted-foreground">
              Your Viva Question Bank (one question per line)
            </label>
            <textarea
              rows={7}
              value={rawQuestions}
              onChange={(e) => setRawQuestions(e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="viva-prep-spinner"
        title="How to Practice for Lab Viva & Oral Exams"
        steps={[
          "Paste your subject's viva or interview questions into the text box (one per line).",
          "Click Pick Random Question to draw a surprise prompt and start the 30-second timer.",
          "Speak your answer aloud before time runs out to build confidence for external vivas.",
        ]}
        faqs={[
          {
            question: "Why practice with a 30-second timer?",
            answer:
              "External examiners usually expect a crisp, accurate definition within the first 20–30 seconds.",
          },
          {
            question: "Can I also prepare flashcards with answers?",
            answer: "Yes, use our Study Flashcards tool for front-and-back Q&A cards.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/flashcards", label: "Study Flashcards" },
          { href: "/tools/speech-timer-calculator", label: "Seminar & Speech Timer" },
          { href: "/tools/dsa-complexity-guide", label: "DSA Big-O Complexity" },
        ]}
      />
    </div>
  );
}
