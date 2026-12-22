"use client";

import { useEffect, useState } from "react";
import { Brain, Play, RotateCcw } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface Question {
  prompt: string;
  answer: number;
}

function makeQuestion(): Question {
  const type = Math.floor(Math.random() * 4);
  if (type === 0) {
    const a = 12 + Math.floor(Math.random() * 88);
    const b = 12 + Math.floor(Math.random() * 88);
    return { prompt: `${a} + ${b}`, answer: a + b };
  }
  if (type === 1) {
    const a = 40 + Math.floor(Math.random() * 60);
    const b = 10 + Math.floor(Math.random() * 35);
    return { prompt: `${a} − ${b}`, answer: a - b };
  }
  if (type === 2) {
    const a = 6 + Math.floor(Math.random() * 19);
    const b = 4 + Math.floor(Math.random() * 12);
    return { prompt: `${a} × ${b}`, answer: a * b };
  }
  const n = 11 + Math.floor(Math.random() * 19);
  return { prompt: `${n}²`, answer: n * n };
}

export default function MentalMathsDrillPage() {
  const [timeLeft, setTimeLeft] = useState(60);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [question, setQuestion] = useState<Question>(() => ({
    prompt: "15 × 8",
    answer: 120,
  }));
  const [input, setInput] = useState("");
  const [correct, setCorrect] = useState(0);
  const [attempted, setAttempted] = useState(0);

  useEffect(() => {
    if (!running) return;
    if (timeLeft <= 0) {
      setRunning(false);
      setFinished(true);
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [running, timeLeft]);

  function startDrill() {
    setTimeLeft(60);
    setCorrect(0);
    setAttempted(0);
    setInput("");
    setFinished(false);
    setQuestion(makeQuestion());
    setRunning(true);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!running || input.trim() === "") return;
    const val = Number(input);
    setAttempted((a) => a + 1);
    if (val === question.answer) {
      setCorrect((c) => c + 1);
    }
    setInput("");
    setQuestion(makeQuestion());
  }

  const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          60-Second Mental Maths Speed Drill
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Sharpen your fast calculation speed for SSC, Bank, CAT, and campus
          placement aptitude tests.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <Brain className="h-4 w-4 text-primary" />
            Speed Arithmetic Challenge
          </CardTitle>
          <Badge variant={timeLeft <= 10 && running ? "destructive" : "default"}>
            {timeLeft}s Left
          </Badge>
        </CardHeader>
        <CardContent className="space-y-5">
          {!running && !finished ? (
            <div className="py-8 text-center">
              <p className="mb-4 text-sm text-muted-foreground">
                Solve as many addition, subtraction, multiplication, and square
                questions as you can in 60 seconds.
              </p>
              <Button type="button" size="lg" onClick={startDrill}>
                <Play className="h-4 w-4" />
                Start 60s Drill
              </Button>
            </div>
          ) : finished ? (
            <div className="space-y-4 rounded-xl border border-border bg-muted/40 p-6 text-center">
              <div className="text-sm font-semibold text-muted-foreground">
                Time&apos;s Up!
              </div>
              <div className="text-4xl font-extrabold text-primary">
                {correct} / {attempted} Correct
              </div>
              <div className="text-sm text-muted-foreground">
                Accuracy: {accuracy}% • Speed: {attempted} Qs/min
              </div>
              <Button type="button" onClick={startDrill}>
                <RotateCcw className="h-4 w-4" />
                Play Again
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-center">
              <div className="rounded-xl border border-border bg-muted/40 py-6 font-mono text-4xl font-extrabold text-foreground">
                {question.prompt} = ?
              </div>
              <div className="mx-auto flex max-w-xs gap-2">
                <Input
                  type="number"
                  autoFocus
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Answer"
                  className="text-center font-mono text-lg font-bold"
                />
                <Button type="submit">Next</Button>
              </div>
              <div className="text-xs text-muted-foreground">
                Score: <span className="font-bold text-foreground">{correct}</span> /{" "}
                {attempted} ({accuracy}% accuracy)
              </div>
            </form>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="mental-maths-drill"
        title="How to Improve Calculation Speed with Mental Maths Drill"
        steps={[
          "Click Start 60s Drill.",
          "Type the answer and press Enter (or Next) to jump immediately to the next question.",
          "Track your score and accuracy % after 60 seconds.",
        ]}
        faqs={[
          {
            question: "Which types of questions are included?",
            answer:
              "Two-digit addition, subtraction, multiplication, and squares (11² to 29²).",
          },
          {
            question: "Does it work on mobile keyboards?",
            answer: "Yes, the numeric keypad opens automatically on phones.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/aptitude-calculator", label: "Aptitude Helper" },
          { href: "/tools/mock-stopwatch", label: "Mock Lap Stopwatch" },
          { href: "/tools/typing-test", label: "Typing Speed Test" },
        ]}
      />
    </div>
  );
}
