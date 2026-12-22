"use client";

import { useMemo, useState } from "react";
import { Maximize2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export default function AspectRatioCalculatorPage() {
  const [origW, setOrigW] = useState("1920");
  const [origH, setOrigH] = useState("1080");
  const [newW, setNewW] = useState("1280");

  const stats = useMemo(() => {
    const w = Math.max(1, Math.round(Number(origW) || 1));
    const h = Math.max(1, Math.round(Number(origH) || 1));
    const g = gcd(w, h);
    const rw = w / g;
    const rh = h / g;
    const targetW = Math.max(1, Math.round(Number(newW) || 1));
    const targetH = Math.round((targetW * h) / w);
    const megapixels = (w * h) / 1_000_000;

    return {
      ratio: `${rw}:${rh}`,
      decimal: (w / h).toFixed(3),
      targetW,
      targetH,
      megapixels: megapixels.toFixed(2),
    };
  }, [origW, origH, newW]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Aspect Ratio &amp; Proportional Resize Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Find the exact Aspect Ratio (e.g. 16:9, 4:5, 3:4) from Width × Height and
          calculate proportional resize dimensions without distortion.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Maximize2 className="h-4 w-4 text-primary" />
            Dimensions &amp; Presets
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: "Full HD (1920×1080)", w: "1920", h: "1080" },
              { label: "Instagram 4:5 (1080×1350)", w: "1080", h: "1350" },
              { label: "Passport (350×450)", w: "350", h: "450" },
              { label: "A4 (2480×3508)", w: "2480", h: "3508" },
            ].map((p) => (
              <Button
                key={p.label}
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  setOrigW(p.w);
                  setOrigH(p.h);
                }}
              >
                {p.label}
              </Button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label>Original Width (px)</Label>
              <Input
                type="number"
                min={1}
                value={origW}
                onChange={(e) => setOrigW(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Original Height (px)</Label>
              <Input
                type="number"
                min={1}
                value={origH}
                onChange={(e) => setOrigH(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Target Width (px)</Label>
              <Input
                type="number"
                min={1}
                value={newW}
                onChange={(e) => setNewW(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-3 rounded-xl border border-border bg-muted/40 p-4 text-center sm:grid-cols-3">
            <div>
              <div className="text-xs text-muted-foreground">Aspect Ratio</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                {stats.ratio}
              </div>
              <div className="text-[11px] text-muted-foreground">
                ({stats.decimal}:1 • {stats.megapixels} MP)
              </div>
            </div>
            <div className="sm:col-span-2">
              <div className="text-xs text-muted-foreground">
                Proportional New Dimensions
              </div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">
                {stats.targetW} × {stats.targetH} px
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="aspect-ratio-calculator"
        title="How to Calculate Aspect Ratio & Proportional Dimensions"
        steps={[
          "Enter Original Width and Original Height (or pick a preset like Full HD, 4:5, Passport, or A4).",
          "Enter your desired Target Width to calculate the exact matching Height.",
          "Use these dimensions in our Photo Resizer so your image never looks stretched.",
        ]}
        faqs={[
          {
            question: "Why is keeping the same aspect ratio important?",
            answer:
              "Resizing with the same ratio prevents photos, faces, and posters from looking squished or stretched.",
          },
          {
            question: "What is Instagram's 4:5 portrait ratio in pixels?",
            answer: "1080 × 1350 px is the standard 4:5 Instagram post size.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/photo-resizer", label: "Photo & Sign Resizer" },
          { href: "/tools/kb-compressor", label: "Exact KB Compressor" },
          { href: "/tools/image-converter", label: "Image Converter" },
        ]}
      />
    </div>
  );
}
