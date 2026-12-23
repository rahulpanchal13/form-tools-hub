"use client";

import { useMemo, useState } from "react";
import { Terminal } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type PermBits = { r: boolean; w: boolean; x: boolean };

function bitsToDigit(b: PermBits): number {
  return (b.r ? 4 : 0) + (b.w ? 2 : 0) + (b.x ? 1 : 0);
}

function bitsToSym(b: PermBits): string {
  return `${b.r ? "r" : "-"}${b.w ? "w" : "-"}${b.x ? "x" : "-"}`;
}

export default function ChmodCronHelperPage() {
  const [owner, setOwner] = useState<PermBits>({ r: true, w: true, x: true });
  const [group, setGroup] = useState<PermBits>({ r: true, w: false, x: true });
  const [other, setOther] = useState<PermBits>({ r: true, w: false, x: true });

  const [cronMin, setCronMin] = useState("0");
  const [cronHour, setCronHour] = useState("9");
  const [cronDom, setCronDom] = useState("*");
  const [cronMonth, setCronMonth] = useState("*");
  const [cronDow, setCronDow] = useState("1-5");

  const chmodResult = useMemo(() => {
    const oct = `${bitsToDigit(owner)}${bitsToDigit(group)}${bitsToDigit(other)}`;
    const sym = `${bitsToSym(owner)}${bitsToSym(group)}${bitsToSym(other)}`;
    return { oct, sym, cmd: `chmod ${oct} filename` };
  }, [owner, group, other]);

  const cronSummary = useMemo(() => {
    const expr = `${cronMin || "*"} ${cronHour || "*"} ${cronDom || "*"} ${cronMonth || "*"} ${cronDow || "*"}`;
    const desc = `Runs at minute ${cronMin || "*"}, hour ${cronHour || "*"}, day-of-month ${cronDom || "*"}, month ${cronMonth || "*"}, weekday ${cronDow || "*"}.`;
    return { expr, desc };
  }, [cronMin, cronHour, cronDom, cronMonth, cronDow]);

  const renderGroup = (
    label: string,
    state: PermBits,
    setter: React.Dispatch<React.SetStateAction<PermBits>>
  ) => (
    <div className="rounded-lg border border-border bg-muted/30 p-3">
      <div className="mb-2 text-xs font-semibold text-foreground">{label}</div>
      <div className="flex gap-3 text-xs">
        {(["r", "w", "x"] as const).map((k) => (
          <label key={k} className="flex cursor-pointer items-center gap-1">
            <input
              type="checkbox"
              checked={state[k]}
              onChange={() => setter((prev) => ({ ...prev, [k]: !prev[k] }))}
              className="accent-primary"
            />
            {k === "r" ? "Read (4)" : k === "w" ? "Write (2)" : "Exec (1)"}
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Unix Chmod &amp; Cron Expression Helper
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Build Linux <span className="font-mono">chmod</span> numeric/symbolic permissions and 5-field Cron schedules.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Terminal className="h-4 w-4 text-primary" />
              1. Linux Chmod Calculator
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {renderGroup("Owner (u)", owner, setOwner)}
            {renderGroup("Group (g)", group, setGroup)}
            {renderGroup("Others (o)", other, setOther)}
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Octal / Symbolic</div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-primary">
                {chmodResult.oct} ({chmodResult.sym})
              </div>
              <div className="mt-1 font-mono text-xs text-muted-foreground">{chmodResult.cmd}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">2. 5-Field Cron Schedule</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-5 gap-2">
              <div className="space-y-1">
                <label className="text-[11px] text-muted-foreground">Min</label>
                <Input value={cronMin} onChange={(e) => setCronMin(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-muted-foreground">Hour</label>
                <Input value={cronHour} onChange={(e) => setCronHour(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-muted-foreground">Day</label>
                <Input value={cronDom} onChange={(e) => setCronDom(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-muted-foreground">Mon</label>
                <Input value={cronMonth} onChange={(e) => setCronMonth(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] text-muted-foreground">Wday</label>
                <Input value={cronDow} onChange={(e) => setCronDow(e.target.value)} />
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Cron Expression</div>
              <div className="mt-1 font-mono text-xl font-extrabold text-primary">{cronSummary.expr}</div>
              <div className="mt-1.5 text-xs text-muted-foreground">{cronSummary.desc}</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="chmod-cron-helper"
        title="How to Use Chmod & Cron Expression Helper"
        steps={[
          "Toggle Read (4), Write (2), and Execute (1) bits for Owner, Group, and Others to get the octal chmod value.",
          "Edit Minute, Hour, Day, Month, and Weekday fields to construct a standard 5-field cron expression.",
        ]}
        faqs={[
          {
            question: "What does chmod 755 mean?",
            answer: "Owner has rwx (7), while Group and Others have r-x (5) — standard for executable scripts and directories.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/regex-tester", label: "Regex Tester & Cheat Sheet" },
          { href: "/tools/subnet-calculator", label: "IPv4 Subnet & CIDR Calculator" },
        ]}
      />
    </div>
  );
}
