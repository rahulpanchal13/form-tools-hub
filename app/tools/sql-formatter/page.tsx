"use client";

import { useState } from "react";
import { Check, Copy, Database } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

const SQL_CLAUSES = [
  "SELECT",
  "FROM",
  "INNER JOIN",
  "LEFT JOIN",
  "RIGHT JOIN",
  "JOIN",
  "ON",
  "WHERE",
  "GROUP BY",
  "HAVING",
  "ORDER BY",
  "LIMIT",
  "INSERT INTO",
  "VALUES",
  "UPDATE",
  "SET",
  "DELETE FROM",
];

function beautifySql(raw: string): string {
  let s = raw.replace(/\s+/g, " ").trim();
  if (!s) return "";

  const keywords = [
    ...SQL_CLAUSES,
    "AND",
    "OR",
    "AS",
    "IN",
    "NOT",
    "NULL",
    "IS",
    "DESC",
    "ASC",
    "DISTINCT",
    "COUNT",
    "SUM",
    "AVG",
    "MAX",
    "MIN",
  ];

  for (const kw of keywords) {
    const re = new RegExp(`\\b${kw}\\b`, "gi");
    s = s.replace(re, kw);
  }

  for (const clause of SQL_CLAUSES) {
    const re = new RegExp(`\\s+\\b(${clause})\\b`, "g");
    s = s.replace(re, `\n$1`);
  }

  s = s.replace(/\s+\b(AND|OR)\b/g, "\n  $1");
  return s.trim();
}

export default function SqlFormatterPage() {
  const [sql, setSql] = useState(
    "select s.id, s.name, d.dept_name from students s inner join departments d on s.dept_id = d.id where s.semester = 3 and s.cgpa >= 7.5 order by s.cgpa desc;"
  );
  const [copied, setCopied] = useState(false);

  async function copySql() {
    if (!sql) return;
    await navigator.clipboard.writeText(sql);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          SQL Query Formatter &amp; Beautifier
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Format messy SQL queries with clean uppercase keywords and clause
          indentation for DBMS lab assignments and project reports.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <Database className="h-4 w-4 text-primary" />
            SQL Editor
          </CardTitle>
          <Button type="button" size="sm" variant="outline" onClick={copySql}>
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy SQL
              </>
            )}
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button type="button" size="sm" onClick={() => setSql(beautifySql(sql))}>
              Format SQL
            </Button>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => setSql((s) => s.replace(/\s+/g, " ").trim())}
            >
              Minify to 1 Line
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setSql("")}
            >
              Clear
            </Button>
          </div>

          <Textarea
            rows={10}
            value={sql}
            onChange={(e) => setSql(e.target.value)}
            placeholder="Paste your SQL query here..."
            className="font-mono text-xs leading-relaxed"
          />
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="sql-formatter"
        title="How to Format SQL Queries Online"
        steps={[
          "Paste your SELECT, JOIN, INSERT, or UPDATE SQL query.",
          "Click Format SQL to uppercase keywords and break clauses cleanly onto new lines.",
          "Click Copy SQL to paste directly into your DBMS lab file or report.",
        ]}
        faqs={[
          {
            question: "Are my SQL queries sent to any server?",
            answer:
              "No, all formatting runs locally inside your browser.",
          },
          {
            question: "Can I also compress SQL into a single line?",
            answer:
              "Yes, click Minify to 1 Line anytime.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/json-formatter", label: "JSON Formatter" },
          { href: "/tools/regex-tester", label: "Regex Tester" },
          { href: "/tools/truth-table", label: "Truth Table Generator" },
        ]}
      />
    </div>
  );
}
