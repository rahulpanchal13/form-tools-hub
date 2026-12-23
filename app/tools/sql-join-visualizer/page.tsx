"use client";

import { useMemo, useState } from "react";
import { Database } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type JoinType = "INNER" | "LEFT" | "RIGHT" | "FULL";

const STUDENTS = [
  { id: 1, name: "Student A", deptId: 10 },
  { id: 2, name: "Student B", deptId: 20 },
  { id: 3, name: "Student C", deptId: null },
];

const DEPTS = [
  { deptId: 10, deptName: "Computer" },
  { deptId: 20, deptName: "Mechanical" },
  { deptId: 30, deptName: "Civil" },
];

export default function SqlJoinVisualizerPage() {
  const [joinType, setJoinType] = useState<JoinType>("INNER");

  const rows = useMemo(() => {
    const out: { sid: string; name: string; did: string; dept: string }[] = [];
    const matchedDeptIds = new Set<number>();

    for (const s of STUDENTS) {
      const match = DEPTS.find((d) => d.deptId === s.deptId);
      if (match) {
        matchedDeptIds.add(match.deptId);
        out.push({
          sid: String(s.id),
          name: s.name,
          did: String(match.deptId),
          dept: match.deptName,
        });
      } else if (joinType === "LEFT" || joinType === "FULL") {
        out.push({
          sid: String(s.id),
          name: s.name,
          did: "NULL",
          dept: "NULL",
        });
      }
    }

    if (joinType === "RIGHT" || joinType === "FULL") {
      for (const d of DEPTS) {
        if (!matchedDeptIds.has(d.deptId)) {
          out.push({
            sid: "NULL",
            name: "NULL",
            did: String(d.deptId),
            dept: d.deptName,
          });
        }
      }
    }

    return out;
  }, [joinType]);

  const sqlQuery = `SELECT s.id, s.name, d.deptName\nFROM Students s\n${joinType} JOIN Departments d\n  ON s.deptId = d.deptId;`;

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          SQL Join Visualizer (Inner / Left / Right / Full)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Toggle JOIN types to inspect matching rows, NULL padding, and SQL syntax.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(["INNER", "LEFT", "RIGHT", "FULL"] as JoinType[]).map((t) => (
          <Button
            key={t}
            size="sm"
            variant={joinType === t ? "default" : "outline"}
            onClick={() => setJoinType(t)}
          >
            {t} JOIN
          </Button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Table A: Students</CardTitle>
          </CardHeader>
          <CardContent className="text-xs font-mono space-y-1">
            {STUDENTS.map((s) => (
              <div key={s.id} className="flex justify-between rounded bg-muted/30 px-2.5 py-1.5">
                <span>id={s.id}, {s.name}</span>
                <span className="text-primary">deptId={s.deptId ?? "NULL"}</span>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Table B: Departments</CardTitle>
          </CardHeader>
          <CardContent className="text-xs font-mono space-y-1">
            {DEPTS.map((d) => (
              <div key={d.deptId} className="flex justify-between rounded bg-muted/30 px-2.5 py-1.5">
                <span className="text-primary">deptId={d.deptId}</span>
                <span>{d.deptName}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Database className="h-4 w-4 text-primary" />
            Result Set ({rows.length} rows)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <pre className="overflow-x-auto rounded-lg bg-muted/40 p-3 font-mono text-xs text-foreground">
            {sqlQuery}
          </pre>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="py-1.5 pr-3">s.id</th>
                <th className="py-1.5 pr-3">s.name</th>
                <th className="py-1.5 pr-3">d.deptId</th>
                <th className="py-1.5">d.deptName</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-b border-border/50 font-mono text-xs">
                  <td className="py-1.5 pr-3">{r.sid}</td>
                  <td className="py-1.5 pr-3">{r.name}</td>
                  <td className="py-1.5 pr-3">{r.did}</td>
                  <td className="py-1.5">{r.dept}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="sql-join-visualizer"
        title="How SQL JOIN Types Differ"
        steps={[
          "Select INNER, LEFT, RIGHT, or FULL JOIN above to see how unmatched rows are kept or dropped.",
          "Unmatched columns are padded with NULL in OUTER joins.",
        ]}
        faqs={[
          {
            question: "What does INNER JOIN return?",
            answer: "Only rows where the join key matches in both Table A and Table B.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/dbms-closure-finder", label: "DBMS Attribute Closure (X⁺)" },
          { href: "/tools/sql-formatter", label: "SQL Formatter & Beautifier" },
        ]}
      />
    </div>
  );
}
