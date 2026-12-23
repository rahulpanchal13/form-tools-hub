"use client";

import { useMemo, useState } from "react";
import { MemoryStick } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function X86AddressCalculatorPage() {
  const [segmentHex, setSegmentHex] = useState("2000");
  const [offsetHex, setOffsetHex] = useState("1A4F");

  const result = useMemo(() => {
    const seg = parseInt(segmentHex.replace(/[^0-9a-fA-F]/g, "") || "0", 16) & 0xffff;
    const off = parseInt(offsetHex.replace(/[^0-9a-fA-F]/g, "") || "0", 16) & 0xffff;
    const shifted = seg << 4;
    const physical = (shifted + off) & 0xfffff;

    return {
      segHex: seg.toString(16).toUpperCase().padStart(4, "0"),
      offHex: off.toString(16).toUpperCase().padStart(4, "0"),
      shiftedHex: shifted.toString(16).toUpperCase().padStart(5, "0"),
      physHex: physical.toString(16).toUpperCase().padStart(5, "0"),
      physDec: physical.toLocaleString(),
    };
  }, [segmentHex, offsetHex]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          8086 Physical Address (Segment:Offset) Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute 20-bit Physical Memory Address (<span className="font-mono">Segment × 10H + Offset</span>) for 8086 Microprocessor.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <MemoryStick className="h-4 w-4 text-primary" />
              16-Bit Hex Registers
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Segment (Hex, e.g. CS/DS)</label>
              <Input maxLength={4} className="font-mono uppercase" value={segmentHex} onChange={(e) => setSegmentHex(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Offset (Hex, e.g. IP/SI)</label>
              <Input maxLength={4} className="font-mono uppercase" value={offsetHex} onChange={(e) => setOffsetHex(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">20-Bit Physical Address</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Physical Address (Hex)</div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-primary">
                {result.physHex}H
              </div>
              <div className="text-xs text-muted-foreground">
                {result.shiftedHex}H + {result.offHex}H (Decimal: {result.physDec})
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="x86-address-calculator"
        title="How 8086 Forms a 20-Bit Physical Address"
        steps={[
          "Enter the 16-bit Segment register (CS, DS, SS, ES) and 16-bit Offset in Hexadecimal.",
          "The 8086 shifts the Segment left by 4 bits (×16) and adds the Offset to address 1 MB memory.",
        ]}
        faqs={[
          {
            question: "What is the addressable memory of Intel 8086?",
            answer: "2²⁰ bytes = 1 MB (00000H to FFFFFH).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/cache-mapping-calculator", label: "Cache Mapping Bit Calculator" },
          { href: "/tools/base-converter", label: "Binary / Hex / Decimal Converter" },
        ]}
      />
    </div>
  );
}
