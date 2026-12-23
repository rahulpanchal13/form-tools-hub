"use client";

import { useEffect, useState } from "react";
import { Check, Copy, FolderKanban, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type TaskStatus = "Pending" | "In Progress" | "Done";

interface ProjectTask {
  id: string;
  moduleName: string;
  assignee: string;
  dueDate: string;
  status: TaskStatus;
}

const STORAGE_KEY = "formseva_group_project_v1";

const DEFAULT_TASKS: ProjectTask[] = [
  { id: "t1", moduleName: "Database Schema & ER Diagram", assignee: "Student 1", dueDate: "2027-01-10", status: "Done" },
  { id: "t2", moduleName: "Frontend Dashboard & Forms", assignee: "Student 2", dueDate: "2027-01-18", status: "In Progress" },
  { id: "t3", moduleName: "Testing & Project Report PDF", assignee: "Student 3", dueDate: "2027-01-25", status: "Pending" },
];

export default function GroupProjectTrackerPage() {
  const [projectTitle, setProjectTitle] = useState("Semester 6 Mini Project — Campus Portal");
  const [tasks, setTasks] = useState<ProjectTask[]>(DEFAULT_TASKS);
  const [moduleName, setModuleName] = useState("");
  const [assignee, setAssignee] = useState("");
  const [dueDate, setDueDate] = useState("2027-02-01");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.tasks && Array.isArray(parsed.tasks)) {
          setTasks(parsed.tasks);
          if (parsed.title) setProjectTitle(parsed.title);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const persist = (nextTitle: string, nextTasks: ProjectTask[]) => {
    setProjectTitle(nextTitle);
    setTasks(nextTasks);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ title: nextTitle, tasks: nextTasks }));
    } catch {
      // ignore
    }
  };

  const addTask = () => {
    if (!moduleName.trim() || !assignee.trim()) return;
    persist(projectTitle, [
      ...tasks,
      {
        id: `t-${Date.now()}`,
        moduleName: moduleName.trim(),
        assignee: assignee.trim(),
        dueDate,
        status: "Pending",
      },
    ]);
    setModuleName("");
    setAssignee("");
  };

  const cycleStatus = (id: string) => {
    const order: TaskStatus[] = ["Pending", "In Progress", "Done"];
    persist(
      projectTitle,
      tasks.map((t) => {
        if (t.id !== id) return t;
        const next = order[(order.indexOf(t.status) + 1) % order.length];
        return { ...t, status: next };
      })
    );
  };

  const removeTask = (id: string) => {
    persist(projectTitle, tasks.filter((t) => t.id !== id));
  };

  const doneCount = tasks.filter((t) => t.status === "Done").length;
  const pct = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;

  const copySummary = async () => {
    const lines = [
      `${projectTitle} (${pct}% Complete)`,
      "",
      ...tasks.map((t) => `• [${t.status}] ${t.moduleName} — ${t.assignee} (Due: ${t.dueDate})`),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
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
            College Group Project &amp; Task Tracker
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Assign project modules to teammates, track deadlines, and toggle status offline. Saved automatically in your browser.
          </p>
        </div>
        <Button type="button" variant="outline" onClick={copySummary}>
          {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
          {copied ? "Copied" : "Copy Status"}
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FolderKanban className="h-4 w-4 text-primary" />
            Project &amp; New Module
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Input
              value={projectTitle}
              onChange={(e) => persist(e.target.value, tasks)}
              className="max-w-md font-semibold"
              placeholder="Project Title"
            />
            <div className="text-sm font-bold text-primary">
              {doneCount} / {tasks.length} Done ({pct}%)
            </div>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
          </div>

          <div className="grid gap-3 pt-2 sm:grid-cols-4">
            <Input
              placeholder="Module / Task Name"
              value={moduleName}
              onChange={(e) => setModuleName(e.target.value)}
              className="sm:col-span-2"
            />
            <Input
              placeholder="Assigned To"
              value={assignee}
              onChange={(e) => setAssignee(e.target.value)}
            />
            <div className="flex gap-2">
              <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
              <Button type="button" onClick={addTask} className="shrink-0">
                <Plus className="mr-1 h-4 w-4" />
                Add
              </Button>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            {tasks.map((t) => (
              <div
                key={t.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-muted/20 px-4 py-3"
              >
                <div>
                  <div className="font-semibold text-foreground">{t.moduleName}</div>
                  <div className="text-xs text-muted-foreground">
                    Owner: {t.assignee} • Due: {t.dueDate}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant={t.status === "Done" ? "default" : "outline"}
                    onClick={() => cycleStatus(t.id)}
                  >
                    {t.status}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeTask(t.id)}
                    aria-label={`Delete ${t.moduleName}`}
                  >
                    <Trash2 className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="group-project-tracker"
        title="How to Manage a College Group Project"
        steps={[
          "Enter your Project Title and add each module with teammate name and due date.",
          "Click the status button on any task to cycle between Pending, In Progress, and Done.",
          "Click Copy Status to share a clean progress update on your team WhatsApp group.",
        ]}
        faqs={[
          {
            question: "Are my project tasks saved automatically?",
            answer: "Yes, tasks are saved in your browser's localStorage with zero account required.",
          },
          {
            question: "Can we also divide a class into random teams?",
            answer: "Yes, check our Team & Group Randomizer tool.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/team-randomizer", label: "Team & Group Randomizer" },
          { href: "/tools/front-page-maker", label: "Assignment Front Page Maker" },
          { href: "/tools/speech-timer-calculator", label: "Seminar & Speech Timer" },
        ]}
      />
    </div>
  );
}
