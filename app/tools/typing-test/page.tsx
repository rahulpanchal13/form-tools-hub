"use client";

import { useEffect, useMemo, useState } from "react";
import { Keyboard, RotateCcw, Timer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

const PASSAGES: Record<"en" | "gu", string[]> = {
  en: [
    "Public administration requires accuracy, transparency, and timely service delivery to citizens. A skilled clerk verifies documents carefully, maintains proper records, and ensures that every application is processed without unnecessary delay.",
    "Digital India has transformed government recruitment and citizen services across every district. Online portals help students submit applications from home, upload verified certificates, and track their exam status quickly and securely.",
    "Consistent daily practice improves both typing speed and accuracy. Focus on keeping your fingers on the home row keys, avoid looking down at the keyboard, and maintain a steady rhythm rather than rushing through difficult words.",
  ],
  gu: [
    "સરકારી વહીવટમાં ચોકસાઈ, પારદર્શિતા અને સમયસર સેવા ખૂબ જ મહત્વની છે. કુશળ ક્લાર્ક દસ્તાવેજોની યોગ્ય ચકાસણી કરે છે અને દરેક અરજીની સમયસર નોંધણી કરે છે.",
    "ડિજિટલ સેવાઓથી વિદ્યાર્થીઓ અને નાગરિકો માટે ઓનલાઇન ફોર્મ ભરવું સરળ બન્યું છે. નિયમિત ટાઇપિંગ પ્રેક્ટિસ કરવાથી ઝડપ અને ચોકસાઈ બંનેમાં સુધારો થાય છે.",
  ],
};

export default function TypingTestPage() {
  const [testLang, setTestLang] = useState<"en" | "gu">("en");
  const [passageIdx, setPassageIdx] = useState(0);
  const [durationSec, setDurationSec] = useState(60);
  const [timeLeft, setTimeLeft] = useState(60);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [typed, setTyped] = useState("");

  const targetText = PASSAGES[testLang][passageIdx % PASSAGES[testLang].length];

  useEffect(() => {
    if (!started || finished) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [started, finished]);

  function resetTest(nextDuration = durationSec, nextLang = testLang, nextIdx = passageIdx) {
    setDurationSec(nextDuration);
    setTimeLeft(nextDuration);
    setTestLang(nextLang);
    setPassageIdx(nextIdx);
    setTyped("");
    setStarted(false);
    setFinished(false);
  }

  const stats = useMemo(() => {
    let correctChars = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === targetText[i]) correctChars++;
    }
    const elapsedSec = Math.max(1, durationSec - timeLeft);
    const elapsedMin = elapsedSec / 60;
    const wpm = started ? Math.round(correctChars / 5 / elapsedMin) : 0;
    const accuracy =
      typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;
    const errors = Math.max(0, typed.length - correctChars);
    return { wpm, accuracy, errors, correctChars };
  }, [typed, targetText, durationSec, timeLeft, started]);

  function handleInput(val: string) {
    if (finished) return;
    if (!started && val.length > 0) {
      setStarted(true);
    }
    setTyped(val);
    if (val.length >= targetText.length) {
      setFinished(true);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          English &amp; Gujarati Typing Speed Test
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Practice for GSSSB, Clerk, and High Court typing tests with live WPM and
          accuracy tracking.
        </p>
      </div>

      <Card>
        <CardContent className="space-y-5 p-6">
          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                size="sm"
                variant={testLang === "en" ? "default" : "outline"}
                onClick={() => resetTest(durationSec, "en", 0)}
              >
                English
              </Button>
              <Button
                type="button"
                size="sm"
                variant={testLang === "gu" ? "default" : "outline"}
                onClick={() => resetTest(durationSec, "gu", 0)}
              >
                ગુજરાતી
              </Button>
              <span className="mx-1 text-muted-foreground">|</span>
              {[60, 120, 300].map((sec) => (
                <Button
                  key={sec}
                  type="button"
                  size="sm"
                  variant={durationSec === sec ? "default" : "outline"}
                  onClick={() => resetTest(sec, testLang, passageIdx)}
                >
                  {sec / 60} Min
                </Button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() =>
                  resetTest(
                    durationSec,
                    testLang,
                    (passageIdx + 1) % PASSAGES[testLang].length
                  )
                }
              >
                Next Passage
              </Button>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => resetTest(durationSec, testLang, passageIdx)}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Restart
              </Button>
            </div>
          </div>

          {/* Live Stats */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase text-muted-foreground">
                Time Left
              </p>
              <p className="mt-0.5 flex items-center justify-center gap-1 text-xl font-bold text-foreground">
                <Timer className="h-4 w-4 text-primary" />
                {timeLeft}s
              </p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase text-muted-foreground">
                Speed (WPM)
              </p>
              <p className="mt-0.5 text-xl font-bold text-primary">{stats.wpm}</p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase text-muted-foreground">
                Accuracy
              </p>
              <p className="mt-0.5 text-xl font-bold text-emerald-600 dark:text-emerald-400">
                {stats.accuracy}%
              </p>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-center">
              <p className="text-[11px] font-semibold uppercase text-muted-foreground">
                Errors
              </p>
              <p className="mt-0.5 text-xl font-bold text-destructive dark:text-red-400">
                {stats.errors}
              </p>
            </div>
          </div>

          {/* Target Paragraph */}
          <div className="select-none rounded-xl border border-border bg-muted/30 p-4 text-base leading-relaxed tracking-wide">
            {targetText.split("").map((char, idx) => {
              let cls = "text-muted-foreground";
              if (idx < typed.length) {
                cls =
                  typed[idx] === char
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "bg-destructive/20 text-destructive dark:text-red-400";
              } else if (idx === typed.length) {
                cls = "border-b-2 border-primary text-foreground";
              }
              return (
                <span key={idx} className={cls}>
                  {char}
                </span>
              );
            })}
          </div>

          {/* Typing Input */}
          <Textarea
            rows={4}
            value={typed}
            onChange={(e) => handleInput(e.target.value)}
            disabled={finished}
            placeholder="Start typing the paragraph above... Timer starts automatically!"
            className="text-base leading-relaxed"
            spellCheck={false}
          />

          {finished && (
            <Alert variant="success">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold">
                  Test Complete! Speed: {stats.wpm} WPM • Accuracy: {stats.accuracy}% •
                  Errors: {stats.errors}
                </span>
                <Button
                  type="button"
                  size="sm"
                  variant="success"
                  onClick={() => resetTest(durationSec, testLang, passageIdx)}
                >
                  <Keyboard className="h-4 w-4" />
                  Try Again
                </Button>
              </div>
            </Alert>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="typing-test"
        title="How to Practice for Clerk & GSSSB Typing Speed Test"
        steps={[
          "Choose English or ગુજરાતી and select your test duration (1 Min, 2 Min, or 5 Min).",
          "Click inside the typing box and start typing — the countdown timer begins automatically.",
          "Green letters show correct keystrokes and red highlights show mistakes.",
          "Check your final WPM (Words Per Minute) and Accuracy % when the timer ends.",
        ]}
        faqs={[
          {
            question: "What typing speed is required in GSSSB / Clerk exams?",
            answer:
              "Most clerk and court exams require 25–35 WPM in English or 20–25 WPM in Gujarati with high accuracy.",
          },
          {
            question: "How is WPM calculated?",
            answer:
              "Standard Gross/Net WPM counts 5 characters as 1 word, divided by the elapsed minutes.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/age-calculator", label: "Exam Age Calculator" },
          { href: "/tools/biodata-maker", label: "Biodata PDF Maker" },
          { href: "/tools/photo-resizer", label: "Photo & Sign Resizer" },
        ]}
      />
    </div>
  );
}
