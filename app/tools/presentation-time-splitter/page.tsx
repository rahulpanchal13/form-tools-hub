"use client";

import { useMemo, useState } from "react";
import { Users } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function PresentationTimeSplitterPage() {
  const [totalMins, setTotalMins] = useState("15");
  const [qaMins, setQaMins] = useState("3");
  const [members, setMembers] = useState("4");

  const split = useMemo(() => {
    const total = Math.max(1, parseFloat(totalMins) || 15);
    const qa = Math.min(total - 1, Math.max(0, parseFloat(qaMins) || 0));
    const count = Math.max(1, parseInt(members, 10) || 1);

    const speakTotal = total - qa;
    const perMemberSec = Math.round((speakTotal * 60) / count);
    const m = Math.floor(perMemberSec / 60);
    const s = perMemberSec % 60;

    return {
      speakTotal: speakTotal.toFixed(1),
      perMemberLabel: `${m}m ${s}s`,
      estWordsPerPerson: Math.round((perMemberSec / 60) * 130),
    };
  }, [totalMins, qaMins, members]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Group Presentation Time-Split Planner
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Allocate fair per-speaker minutes and Q&amp;A buffer for college group seminars and project vivas.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Users className="h-4 w-4 text-primary" />
            Presentation Slot &amp; Team Size
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Total Slot (Minutes)</label>
            <Input type="number" min={1} value={totalMins} onChange={(e) => setTotalMins(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Q&amp;A Buffer (Minutes)</label>
            <Input type="number" min={0} value={qaMins} onChange={(e) => setQaMins(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Group Members</label>
            <Input type="number" min={1} value={members} onChange={(e) => setMembers(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-primary/10 p-4">
          <div className="text-xs text-muted-foreground">Time per Member</div>
          <div className="text-2xl font-extrabold text-primary">{split.perMemberLabel}</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Total Speaking Time</div>
          <div className="text-2xl font-extrabold text-foreground">{split.speakTotal} min</div>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="text-xs text-muted-foreground">Script Budget / Speaker</div>
          <div className="text-2xl font-extrabold text-foreground">~{split.estWordsPerPerson} words</div>
        </div>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="presentation-time-splitter"
        title="How to Pace a Group Seminar"
        steps={[
          "Enter your total seminar slot, reserve minutes for faculty Q&A, and enter team size.",
          "Each member's speaking script is estimated at ~130 words per minute.",
        ]}
        faqs={[
          {
            question: "Why reserve Q&A time?",
            answer: "Panels often deduct marks if slides overrun into Q&A time.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/speech-timer-calculator", label: "Speech & Presentation Timer" },
          { href: "/tools/group-project-tracker", label: "Group Project Task Tracker" },
        ]}
      />
    </div>
  );
}
