"use client";

import { useState } from "react";
import { Braces, RefreshCw } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function makeUuid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export default function UuidDummyJsonGeneratorPage() {
  const [count, setCount] = useState("5");
  const [seed, setSeed] = useState(1);

  const n = Math.min(25, Math.max(1, parseInt(count, 10) || 5));
  const uuids = Array.from({ length: n }, () => makeUuid());
  const mockRecords = uuids.map((id, idx) => ({
    id,
    label: `Sample User ${idx + 1}`,
    email: `demo.user${idx + 1}@example.com`,
    score: 70 + ((idx * 7 + seed) % 30),
  }));

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          UUID v4 &amp; Dummy JSON Data Generator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Generate UUID v4 IDs and generic dummy JSON arrays for frontend/API testing.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <Braces className="h-4 w-4 text-primary" />
            Count (1–25)
          </CardTitle>
          <div className="flex items-center gap-2">
            <Input
              type="number"
              min={1}
              max={25}
              value={count}
              onChange={(e) => setCount(e.target.value)}
              className="w-24"
            />
            <Button size="sm" onClick={() => setSeed((s) => s + 1)} className="gap-1.5">
              <RefreshCw className="h-4 w-4" /> Regenerate
            </Button>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div>
            <div className="mb-1.5 text-xs font-semibold text-muted-foreground">UUID v4 List</div>
            <pre className="max-h-72 overflow-auto rounded-lg bg-muted/30 p-3 font-mono text-xs">
              {uuids.join("\n")}
            </pre>
          </div>
          <div>
            <div className="mb-1.5 text-xs font-semibold text-muted-foreground">Dummy JSON Array</div>
            <pre className="max-h-72 overflow-auto rounded-lg bg-muted/30 p-3 font-mono text-xs">
              {JSON.stringify(mockRecords, null, 2)}
            </pre>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="uuid-dummy-json-generator"
        title="How to Generate Mock IDs & JSON for Projects"
        steps={[
          "Choose how many records (1–25) you need and click Regenerate.",
          "Copy the UUID v4 list or placeholder JSON directly into your project seed file.",
        ]}
        faqs={[
          {
            question: "Does this contain any real personal data?",
            answer: "No, all generated names and emails are strictly generic example.com placeholders.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/json-formatter", label: "JSON Formatter & Validator" },
          { href: "/tools/csv-table-converter", label: "CSV to JSON / Table Converter" },
        ]}
      />
    </div>
  );
}
