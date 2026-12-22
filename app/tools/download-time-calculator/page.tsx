"use client";

import { useMemo, useState } from "react";
import { DownloadCloud } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function formatDuration(sec: number): string {
  const s = Math.max(0, Math.round(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (h > 0) return `${h}h ${m}m ${rem}s`;
  if (m > 0) return `${m}m ${rem}s`;
  return `${rem}s`;
}

export default function DownloadTimeCalculatorPage() {
  const [size, setSize] = useState("2.5");
  const [sizeUnit, setSizeUnit] = useState<"MB" | "GB">("GB");
  const [speedMbps, setSpeedMbps] = useState("40");

  const stats = useMemo(() => {
    const val = Math.max(0, Number(size) || 0);
    const megabytes = sizeUnit === "GB" ? val * 1024 : val;
    const megabits = megabytes * 8;
    const speed = Math.max(0.1, Number(speedMbps) || 1);
    const seconds = megabits / speed;
    const mbPerSec = speed / 8;

    return {
      formatted: formatDuration(seconds),
      mbPerSec: mbPerSec.toFixed(2),
    };
  }, [size, sizeUnit, speedMbps]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Lecture Video &amp; File Download Time Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Check how long a lecture video, study PDF bundle, or software file will
          take to download at your Wi-Fi or mobile data speed (Mbps).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <DownloadCloud className="h-4 w-4 text-primary" />
            File Size &amp; Internet Speed
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label>File Size</Label>
              <Input
                type="number"
                min={0}
                step="0.1"
                value={size}
                onChange={(e) => setSize(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Unit</Label>
              <div className="flex gap-2">
                {(["MB", "GB"] as const).map((u) => (
                  <Button
                    key={u}
                    type="button"
                    size="sm"
                    variant={sizeUnit === u ? "default" : "outline"}
                    onClick={() => setSizeUnit(u)}
                    className="flex-1"
                  >
                    {u}
                  </Button>
                ))}
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Internet Speed (Mbps)</Label>
              <Input
                type="number"
                min={0.1}
                step="1"
                value={speedMbps}
                onChange={(e) => setSpeedMbps(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-muted/40 p-4 text-center">
            <div>
              <div className="text-xs text-muted-foreground">
                Estimated Download Time
              </div>
              <div className="mt-1 text-3xl font-extrabold text-primary">
                {stats.formatted}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Actual Speed</div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                {stats.mbPerSec} MB/s
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="download-time-calculator"
        title="How to Calculate File Download Time"
        steps={[
          "Enter the File Size and choose MB or GB.",
          "Enter your internet connection speed in Mbps.",
          "Instantly see Estimated Download Time and real MB/s transfer speed.",
        ]}
        faqs={[
          {
            question: "Why is MB/s smaller than Mbps?",
            answer:
              "1 Byte = 8 bits, so a 40 Mbps internet plan downloads at a maximum of 5 MB/s.",
          },
          {
            question: "Does this convert KB, MB, and GB too?",
            answer:
              "For exact binary storage conversions, try our Science & Data Unit Converter.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/unit-converter", label: "Data Unit Converter" },
          { href: "/tools/pdf-compressor", label: "PDF Compressor" },
          { href: "/tools/kb-compressor", label: "Exact KB Compressor" },
        ]}
      />
    </div>
  );
}
