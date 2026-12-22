"use client";

import { useState } from "react";
import { Shuffle, Sparkles, Users } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function TeamRandomizerPage() {
  const [namesText, setNamesText] = useState(
    "Student 1\nStudent 2\nStudent 3\nStudent 4\nStudent 5\nStudent 6\nStudent 7\nStudent 8"
  );
  const [teamCount, setTeamCount] = useState("2");
  const [teams, setTeams] = useState<string[][]>([]);
  const [picked, setPicked] = useState<string | null>(null);

  function getNames(): string[] {
    return namesText
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function generateTeams() {
    const names = shuffleArray(getNames());
    const count = Math.min(20, Math.max(1, Number(teamCount) || 2));
    const buckets: string[][] = Array.from({ length: count }, () => []);
    names.forEach((name, idx) => {
      buckets[idx % count].push(name);
    });
    setTeams(buckets);
    setPicked(null);
  }

  function pickOne() {
    const names = getNames();
    if (names.length === 0) return;
    const chosen = names[Math.floor(Math.random() * names.length)];
    setPicked(chosen);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Random Team &amp; Viva Order Generator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Paste student names to split them into fair random project groups,
          shuffle presentation order, or pick a random student.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Users className="h-4 w-4 text-primary" />
            Student List &amp; Group Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="tr-names">
              Names (one per line or comma-separated)
            </Label>
            <Textarea
              id="tr-names"
              rows={6}
              value={namesText}
              onChange={(e) => setNamesText(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <div className="w-36 space-y-1.5">
              <Label htmlFor="tr-count">Number of Teams</Label>
              <Input
                id="tr-count"
                type="number"
                min={1}
                max={20}
                value={teamCount}
                onChange={(e) => setTeamCount(e.target.value)}
              />
            </div>
            <Button type="button" onClick={generateTeams}>
              <Shuffle className="h-4 w-4" />
              Generate Random Teams
            </Button>
            <Button type="button" variant="secondary" onClick={pickOne}>
              <Sparkles className="h-4 w-4" />
              Pick 1 Random Student
            </Button>
          </div>

          {picked && (
            <div className="rounded-xl border border-primary/30 bg-primary/10 p-4 text-center">
              <div className="text-xs text-muted-foreground">Selected Student</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                {picked}
              </div>
            </div>
          )}

          {teams.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {teams.map((members, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-border bg-muted/30 p-3.5"
                >
                  <div className="mb-2 text-xs font-bold uppercase tracking-wider text-primary">
                    Team {idx + 1} ({members.length})
                  </div>
                  <ul className="space-y-1 text-sm text-foreground">
                    {members.map((m, i) => (
                      <li key={i}>
                        {i + 1}. {m}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="team-randomizer"
        title="How to Generate Random Project Teams & Viva Order"
        steps={[
          "Paste the list of student names (separated by new lines or commas).",
          "Choose how many teams you want and click Generate Random Teams.",
          "Or click Pick 1 Random Student for fair viva / presentation turns.",
        ]}
        faqs={[
          {
            question: "Can I use this to shuffle viva or presentation order?",
            answer:
              "Yes, set Number of Teams to 1 and click Generate Random Teams to get a shuffled list order.",
          },
          {
            question: "Are the names saved or sent anywhere?",
            answer:
              "No, shuffling happens locally inside your browser.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/expense-splitter", label: "Group Expense Splitter" },
          { href: "/tools/timetable-maker", label: "Timetable Maker" },
          { href: "/tools/front-page-maker", label: "Assignment Front Page" },
        ]}
      />
    </div>
  );
}
