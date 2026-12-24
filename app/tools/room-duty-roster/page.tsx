"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Printer, Users } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function RoomDutyRosterPage() {
  const [roomTitle, setRoomTitle] = useState("Hostel Room 204 — Weekly Duty Chart");
  const [membersRaw, setMembersRaw] = useState("Member 1, Member 2, Member 3, Member 4");
  const [dutiesRaw, setDutiesRaw] = useState(
    "Room Sweeping, Drinking Water Refill, Dustbin & Trash, Desk & Washbasin"
  );
  const [weeks, setWeeks] = useState("4");
  const [copied, setCopied] = useState(false);

  const schedule = useMemo(() => {
    const members = membersRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const duties = dutiesRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const numWeeks = Math.min(12, Math.max(1, parseInt(weeks, 10) || 4));
    if (members.length === 0 || duties.length === 0) return { members, duties, rows: [] };

    const rows = Array.from({ length: numWeeks }, (_, wIdx) => {
      const assignments = duties.map((_, dIdx) => {
        const mIdx = (wIdx + dIdx) % members.length;
        return members[mIdx];
      });
      return { week: `Week ${wIdx + 1}`, assignments };
    });

    return { members, duties, rows };
  }, [membersRaw, dutiesRaw, weeks]);

  const copySchedule = async () => {
    const lines = [
      roomTitle,
      "",
      ...schedule.rows.map(
        (r) =>
          `${r.week}: ` +
          schedule.duties.map((d, i) => `${d} -> ${r.assignments[i]}`).join(" | ")
      ),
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
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Hostel &amp; PG Roommate Duty Roster Maker
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Automatically rotate weekly hostel/PG chores fairly among roommates. Print to stick on the room door or copy for your WhatsApp group.
          </p>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={copySchedule}>
            {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
            {copied ? "Copied" : "Copy for WhatsApp"}
          </Button>
          <Button type="button" onClick={() => window.print()}>
            <Printer className="mr-2 h-4 w-4" />
            Print / Save PDF
          </Button>
        </div>
      </div>

      <Card className="print:hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Users className="h-4 w-4 text-primary" />
            Roommates &amp; Chores Setup
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">
              Chart Title
            </label>
            <Input
              value={roomTitle}
              onChange={(e) => setRoomTitle(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">
              Number of Weeks (1–12)
            </label>
            <Input
              type="number"
              min={1}
              max={12}
              value={weeks}
              onChange={(e) => setWeeks(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">
              Roommates (comma-separated)
            </label>
            <Input
              value={membersRaw}
              onChange={(e) => setMembersRaw(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">
              Duties / Chores (comma-separated)
            </label>
            <Input
              value={dutiesRaw}
              onChange={(e) => setDutiesRaw(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <div className="rounded-xl border border-border bg-card p-6 text-foreground shadow-sm print:border-none print:bg-white print:p-0 print:text-slate-900 print:shadow-none">
        <h2 className="mb-4 border-b-2 border-foreground/80 pb-2 text-lg font-extrabold print:border-slate-800">
          {roomTitle}
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase text-muted-foreground print:border-slate-300 print:text-slate-600">
                <th className="py-2 pr-3">Week</th>
                {schedule.duties.map((d) => (
                  <th key={d} className="py-2 pr-3">
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {schedule.rows.map((r) => (
                <tr key={r.week} className="border-b border-border/60 print:border-slate-200">
                  <td className="py-2.5 pr-3 font-bold text-foreground print:text-slate-800">{r.week}</td>
                  {r.assignments.map((person, idx) => (
                    <td key={idx} className="py-2.5 pr-3 font-medium text-foreground/80 print:text-slate-700">
                      {person}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="print:hidden space-y-6">
        <AdSlot variant="banner" />
        <SeoContentSection
          toolId="room-duty-roster"
          title="How to Create a Fair Roommate Duty Roster"
          steps={[
            "Enter all roommate names separated by commas.",
            "Enter weekly chores such as Room Sweeping, Water Refill, and Dustbin.",
            "Print the auto-rotated schedule for your hostel door or click Copy for WhatsApp.",
          ]}
          faqs={[
            {
              question: "How does the rotation ensure fairness?",
              answer:
                "Each week shifts every duty by one roommate in round-robin order so everyone shares every chore equally.",
            },
            {
              question: "Can we also split hostel electricity and mess bills?",
              answer:
                "Yes, use our Hostel Light Bill Splitter and Group Expense Splitter tools.",
            },
          ]}
          relatedLinks={[
            { href: "/tools/electricity-bill-calculator", label: "Hostel Light Bill Splitter" },
            { href: "/tools/expense-splitter", label: "Group Expense Splitter" },
            { href: "/tools/hostel-budget", label: "Hostel Monthly Budget" },
          ]}
        />
      </div>
    </div>
  );
}
