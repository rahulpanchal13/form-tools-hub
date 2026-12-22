"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface SubjectRow {
  name: string;
  obtained: number;
  total: number;
}

export default function PercentageCgpaPage() {
  const [cgpa, setCgpa] = useState<string>("8.4");
  const [multiplier, setMultiplier] = useState<number>(9.5);

  const [subjects, setSubjects] = useState<SubjectRow[]>([
    { name: "Subject 1", obtained: 78, total: 100 },
    { name: "Subject 2", obtained: 84, total: 100 },
    { name: "Subject 3", obtained: 72, total: 100 },
  ]);

  const parsedCgpa = parseFloat(cgpa) || 0;
  const cgpaPercent = Math.min(100, Math.max(0, parsedCgpa * multiplier));

  const totalObtained = subjects.reduce((acc, s) => acc + (Number(s.obtained) || 0), 0);
  const totalMax = subjects.reduce((acc, s) => acc + (Number(s.total) || 0), 0);
  const overallPercent = totalMax > 0 ? (totalObtained / totalMax) * 100 : 0;

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Percentage & CGPA Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Convert university CGPA/SPI to percentage (9.5x CBSE or 10x GTU scale) or
          calculate total marks & percentage for admission/job forms.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>CGPA / SPI to Percentage</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label>Enter CGPA / SPI</Label>
              <Input
                type="number"
                step="0.01"
                min="0"
                max="10"
                value={cgpa}
                onChange={(e) => setCgpa(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label>University Formula</Label>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant={multiplier === 9.5 ? "default" : "outline"}
                  onClick={() => setMultiplier(9.5)}
                >
                  CBSE / UGC (× 9.5)
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={multiplier === 10 ? "default" : "outline"}
                  onClick={() => setMultiplier(10)}
                >
                  GTU / Direct (× 10)
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-primary/30 bg-primary/10 p-4 text-center">
              <p className="text-xs font-semibold uppercase text-primary">
                Equivalent Percentage
              </p>
              <p className="mt-1 text-3xl font-bold text-foreground">
                {cgpaPercent.toFixed(2)}%
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle>Subject Marks & % Calculator</CardTitle>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() =>
                setSubjects((prev) => [
                  ...prev,
                  { name: `Subject ${prev.length + 1}`, obtained: 0, total: 100 },
                ])
              }
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="max-h-60 space-y-2 overflow-y-auto pr-1">
              {subjects.map((sub, i) => (
                <div key={i} className="grid grid-cols-12 items-center gap-2">
                  <Input
                    type="text"
                    value={sub.name}
                    onChange={(e) => {
                      const copy = [...subjects];
                      copy[i].name = e.target.value;
                      setSubjects(copy);
                    }}
                    className="col-span-5 h-8 text-xs"
                  />
                  <Input
                    type="number"
                    value={sub.obtained}
                    onChange={(e) => {
                      const copy = [...subjects];
                      copy[i].obtained = Number(e.target.value);
                      setSubjects(copy);
                    }}
                    className="col-span-3 h-8 text-xs"
                    placeholder="Obt"
                  />
                  <Input
                    type="number"
                    value={sub.total}
                    onChange={(e) => {
                      const copy = [...subjects];
                      copy[i].total = Number(e.target.value);
                      setSubjects(copy);
                    }}
                    className="col-span-3 h-8 text-xs"
                    placeholder="Max"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setSubjects((prev) => prev.filter((_, idx) => idx !== i))}
                    className="col-span-1 h-8 w-8 text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center">
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                Total: {totalObtained} / {totalMax}
              </p>
              <p className="mt-1 text-2xl font-bold text-foreground">
                {overallPercent.toFixed(2)}%
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="percentage-cgpa"
        title="How to Convert CGPA / SPI to Percentage"
        steps={[
          "Enter your CGPA or SPI in the left card.",
          "Choose your university's conversion formula: 9.5× (CBSE / UGC standard) or 10× (GTU / direct 10-point scale).",
          "For subject-wise marks, enter Obtained and Max marks on the right card (click '+ Add' for more subjects).",
          "Copy your exact percentage directly into your exam or admission form.",
        ]}
        faqs={[
          {
            question: "Which formula does CBSE / UGC use for CGPA to Percentage?",
            answer:
              "CBSE and many Indian universities use Percentage = CGPA × 9.5. Some technical universities like GTU use (SPI/CGPA - 0.5) × 10 or × 10 depending on the circular — always check your marksheet back.",
          },
          {
            question: "Can I calculate percentage for 10th or 12th board subjects?",
            answer:
              "Yes! Use the Subject Marks & % Calculator on the right to add all your subjects and get the exact total and percentage.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/age-calculator", label: "Exam Age Calculator" },
          { href: "/tools/biodata-maker", label: "Biodata PDF Maker" },
          { href: "/tools/pdf-merger", label: "PDF Merger" },
        ]}
      />
    </div>
  );
}
