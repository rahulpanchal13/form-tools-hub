"use client";

import { useEffect, useState } from "react";
import { CalendarClock, Pause, Play, Plus, RotateCcw, Timer, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ExamItem {
  id: string;
  name: string;
  date: string;
}

const MODES = [
  { id: "study25", label: "25m Focus", seconds: 25 * 60 },
  { id: "study50", label: "50m Deep Study", seconds: 50 * 60 },
  { id: "break5", label: "5m Break", seconds: 5 * 60 },
];

export default function StudyTimerPage() {
  const [modeId, setModeId] = useState("study25");
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [sessionsDone, setSessionsDone] = useState(0);

  const [exams, setExams] = useState<ExamItem[]>([
    { id: "ex-1", name: "Target Exam", date: "2027-03-15" },
  ]);
  const [examName, setExamName] = useState("");
  const [examDate, setExamDate] = useState("2027-02-01");

  useEffect(() => {
    try {
      const savedExams = localStorage.getItem("formseva_exam_countdowns");
      if (savedExams) {
        const parsed = JSON.parse(savedExams) as ExamItem[];
        if (Array.isArray(parsed) && parsed.length > 0) setExams(parsed);
      }
      const savedSessions = localStorage.getItem("formseva_study_sessions");
      if (savedSessions) setSessionsDone(Number(savedSessions) || 0);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (modeId !== "break5") {
            setSessionsDone((s) => {
              const next = s + 1;
              try {
                localStorage.setItem("formseva_study_sessions", String(next));
              } catch {
                // ignore
              }
              return next;
            });
          }
          try {
            const AudioCtx = window.AudioContext;
            if (AudioCtx) {
              const ctx = new AudioCtx();
              const osc = ctx.createOscillator();
              osc.type = "sine";
              osc.frequency.setValueAtTime(660, ctx.currentTime);
              osc.connect(ctx.destination);
              osc.start();
              osc.stop(ctx.currentTime + 0.25);
            }
          } catch {
            // ignore audio error
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [running, modeId]);

  const activeMode = MODES.find((m) => m.id === modeId) ?? MODES[0];
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const progressPct = Math.round(
    ((activeMode.seconds - secondsLeft) / activeMode.seconds) * 100
  );

  function switchMode(m: (typeof MODES)[number]) {
    setRunning(false);
    setModeId(m.id);
    setSecondsLeft(m.seconds);
  }

  function saveExams(next: ExamItem[]) {
    setExams(next);
    try {
      localStorage.setItem("formseva_exam_countdowns", JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  function addExam(e: React.FormEvent) {
    e.preventDefault();
    if (!examName.trim() || !examDate) return;
    saveExams([
      ...exams,
      { id: `ex-${Date.now()}`, name: examName.trim(), date: examDate },
    ]);
    setExamName("");
  }

  function getDaysLeft(isoDate: string) {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const target = new Date(`${isoDate}T00:00:00`);
    const diff = Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Exam Countdown &amp; Study Pomodoro Timer
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Track how many days are left for your exam and stay focused with a clean
          25/50-minute study timer.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Pomodoro Timer */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="flex items-center gap-2">
              <Timer className="h-4 w-4 text-primary" />
              Study Focus Timer
            </CardTitle>
            <Badge variant="success">{sessionsDone} Sessions Done</Badge>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-3 gap-2">
              {MODES.map((m) => (
                <Button
                  key={m.id}
                  type="button"
                  size="sm"
                  variant={modeId === m.id ? "default" : "outline"}
                  onClick={() => switchMode(m)}
                >
                  {m.label}
                </Button>
              ))}
            </div>

            <div className="rounded-xl border border-border bg-muted/40 p-6 text-center">
              <p className="font-mono text-5xl font-bold tracking-tight text-foreground">
                {mins}:{secs}
              </p>
              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-primary transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                size="lg"
                className="flex-1"
                onClick={() => setRunning((r) => !r)}
              >
                {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {running ? "Pause" : "Start Study"}
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                onClick={() => {
                  setRunning(false);
                  setSecondsLeft(activeMode.seconds);
                }}
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Exam Countdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarClock className="h-4 w-4 text-primary" />
              Exam Date Countdown
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={addExam} className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <Label>Exam Name</Label>
                  <Input
                    value={examName}
                    onChange={(e) => setExamName(e.target.value)}
                    placeholder="e.g. GPSC / SSC"
                  />
                </div>
                <div className="space-y-1">
                  <Label>Exam Date</Label>
                  <Input
                    type="date"
                    value={examDate}
                    onChange={(e) => setExamDate(e.target.value)}
                  />
                </div>
              </div>
              <Button type="submit" size="sm" variant="secondary" className="w-full">
                <Plus className="h-3.5 w-3.5" />
                Add Exam Countdown
              </Button>
            </form>

            <div className="space-y-2">
              {exams.map((ex) => {
                const days = getDaysLeft(ex.date);
                return (
                  <div
                    key={ex.id}
                    className="flex items-center justify-between rounded-lg border border-border bg-muted/40 px-3.5 py-2.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-foreground">{ex.name}</p>
                      <p className="text-xs text-muted-foreground">{ex.date}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={days <= 15 ? "warning" : "success"}>
                        {days > 0
                          ? `${days} days left`
                          : days === 0
                          ? "Today!"
                          : "Completed"}
                      </Badge>
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        onClick={() =>
                          saveExams(exams.filter((item) => item.id !== ex.id))
                        }
                        className="h-7 w-7 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="study-timer"
        title="How to Use the Exam Countdown & Pomodoro Study Timer"
        steps={[
          "Add your upcoming exam name and date on the right to see exact Days Left.",
          "Pick 25m Focus or 50m Deep Study on the left and click Start Study.",
          "Take a 5m Break after each completed session — your progress saves automatically.",
        ]}
        faqs={[
          {
            question: "Are my exam countdowns saved if I close the browser?",
            answer:
              "Yes, your exam dates and completed study sessions are saved locally in your browser's localStorage.",
          },
          {
            question: "What is the Pomodoro study technique?",
            answer:
              "Studying in focused 25-minute or 50-minute blocks followed by a short 5-minute break improves retention and prevents burnout.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/typing-test", label: "Typing Speed Test" },
          { href: "/tools/exam-score", label: "Negative Marking Calc" },
          { href: "/tools/dv-checklist", label: "DV Checklist" },
        ]}
      />
    </div>
  );
}
