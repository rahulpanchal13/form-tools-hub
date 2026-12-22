"use client";

import { useEffect, useState } from "react";
import { ClipboardList, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type AppStatus = "Applied" | "Admit Card" | "Selected" | "Pending";

interface AppEntry {
  id: string;
  title: string;
  appId: string;
  deadline: string;
  status: AppStatus;
}

const DEFAULT_APPS: AppEntry[] = [
  {
    id: "1",
    title: "State Scholarship Portal",
    appId: "SCH-2026-0001",
    deadline: "30-12-2026",
    status: "Applied",
  },
  {
    id: "2",
    title: "Competitive Exam Form",
    appId: "EXM-2026-0042",
    deadline: "15-01-2027",
    status: "Pending",
  },
];

const STORAGE_KEY = "formseva_app_tracker_v1";

export default function ApplicationTrackerPage() {
  const [apps, setApps] = useState<AppEntry[]>(DEFAULT_APPS);
  const [title, setTitle] = useState("");
  const [appId, setAppId] = useState("");
  const [deadline, setDeadline] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as AppEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) setApps(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
    } catch {
      // ignore storage errors
    }
  }, [apps]);

  function addEntry(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setApps((prev) => [
      {
        id: String(Date.now()),
        title: title.trim(),
        appId: appId.trim() || "—",
        deadline: deadline.trim() || "—",
        status: "Applied",
      },
      ...prev,
    ]);
    setTitle("");
    setAppId("");
    setDeadline("");
  }

  function cycleStatus(id: string) {
    const order: AppStatus[] = ["Pending", "Applied", "Admit Card", "Selected"];
    setApps((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const next = order[(order.indexOf(item.status) + 1) % order.length];
        return { ...item, status: next };
      })
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Exam, Scholarship &amp; Internship Application Tracker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Save your Exam Forms, Scholarship Application IDs, and deadlines in one
          place locally in your browser — never lose an Application ID again.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ClipboardList className="h-4 w-4 text-primary" />
            Add Application ({apps.length} Saved)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={addEntry} className="grid gap-2 sm:grid-cols-12">
            <Input
              placeholder="Exam / Scholarship / Company"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="sm:col-span-5"
            />
            <Input
              placeholder="Application ID"
              value={appId}
              onChange={(e) => setAppId(e.target.value)}
              className="sm:col-span-3"
            />
            <Input
              placeholder="Date / Deadline"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="sm:col-span-2"
            />
            <Button
              type="submit"
              disabled={!title.trim()}
              className="sm:col-span-2"
            >
              <Plus className="h-4 w-4" />
              Save
            </Button>
          </form>

          <div className="space-y-2">
            {apps.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border px-3 py-2.5 text-sm"
              >
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-foreground">{item.title}</div>
                  <div className="text-xs text-muted-foreground">
                    ID: <span className="font-mono">{item.appId}</span> • Date:{" "}
                    {item.deadline}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant={item.status === "Selected" ? "default" : "secondary"}
                    onClick={() => cycleStatus(item.id)}
                  >
                    {item.status}
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() =>
                      setApps((prev) => prev.filter((x) => x.id !== item.id))
                    }
                    aria-label="Delete application"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="application-tracker"
        title="How to Track Exam, Scholarship & Internship Applications"
        steps={[
          "Enter the Exam, Scholarship, or Company name along with your Application ID and Deadline.",
          "Tap the status button to update between Pending, Applied, Admit Card, and Selected.",
          "All entries stay saved locally in your browser with zero login.",
        ]}
        faqs={[
          {
            question: "Are my Application IDs stored on a server?",
            answer:
              "No, everything is saved privately inside your own browser's localStorage.",
          },
          {
            question: "Can I use this for Digital Gujarat / NSP scholarships?",
            answer:
              "Yes, it is designed for tracking all government exams, scholarships, and campus placements.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/dv-checklist", label: "DV Document Checklist" },
          { href: "/tools/resume-builder", label: "Student Resume Builder" },
          { href: "/tools/age-calculator", label: "Exam Age Calculator" },
        ]}
      />
    </div>
  );
}
