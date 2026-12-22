"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Palette } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const clean = hex.replace("#", "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function rgbToHsl(r: number, g: number, b: number) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h /= 6;
  }
  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export default function ColorConverterPage() {
  const [hex, setHex] = useState("#2563EB");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const formats = useMemo(() => {
    const rgb = hexToRgb(hex) || { r: 37, g: 99, b: 235 };
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    return {
      hex: hex.toUpperCase(),
      rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
      hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
    };
  }, [hex]);

  async function copyVal(key: string, val: string) {
    await navigator.clipboard.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Color Picker &amp; HEX / RGB / HSL Converter
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Pick any color visually and copy its HEX, RGB, or HSL CSS code in 1
          click for Web Development labs and UI presentations.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Palette className="h-4 w-4 text-primary" />
            Color Picker &amp; Formats
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex flex-wrap items-center gap-4">
            <input
              type="color"
              value={/^#[0-9a-fA-F]{6}$/.test(hex) ? hex : "#2563EB"}
              onChange={(e) => setHex(e.target.value.toUpperCase())}
              className="h-16 w-24 cursor-pointer rounded-lg border border-border bg-transparent"
              aria-label="Pick color"
            />
            <div className="space-y-1.5">
              <Label htmlFor="col-hex">HEX Color Code</Label>
              <Input
                id="col-hex"
                value={hex}
                onChange={(e) => setHex(e.target.value)}
                className="w-40 font-mono uppercase"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { key: "hex", label: "HEX", val: formats.hex },
              { key: "rgb", label: "RGB", val: formats.rgb },
              { key: "hsl", label: "HSL", val: formats.hsl },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-3"
              >
                <div>
                  <div className="text-xs text-muted-foreground">{item.label}</div>
                  <div className="mt-0.5 font-mono text-xs font-bold text-foreground">
                    {item.val}
                  </div>
                </div>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  onClick={() => copyVal(item.key, item.val)}
                  aria-label={`Copy ${item.label}`}
                >
                  {copiedKey === item.key ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="color-converter"
        title="How to Pick & Convert HEX, RGB, and HSL Colors"
        steps={[
          "Use the color picker box or enter a 6-digit HEX code (e.g. #2563EB).",
          "Instantly view the equivalent RGB and HSL CSS values.",
          "Click the Copy icon next to any format to paste into your CSS.",
        ]}
        faqs={[
          {
            question: "Which color format is best for CSS?",
            answer:
              "All three (HEX, RGB, and HSL) work in all modern browsers; HSL is easiest for adjusting lightness and saturation.",
          },
          {
            question: "Does this work offline?",
            answer: "Yes, it runs 100% locally in your browser.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/json-formatter", label: "JSON Formatter" },
          { href: "/tools/regex-tester", label: "Regex Tester" },
          { href: "/tools/aspect-ratio-calculator", label: "Aspect Ratio Calc" },
        ]}
      />
    </div>
  );
}
