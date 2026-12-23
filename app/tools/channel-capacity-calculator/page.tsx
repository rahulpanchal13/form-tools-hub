"use client";

import { useMemo, useState } from "react";
import { Radio } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ChannelCapacityCalculatorPage() {
  const [bandwidthKhz, setBandwidthKhz] = useState("20");
  const [snrDb, setSnrDb] = useState("30");
  const [levelsM, setLevelsM] = useState("4");

  const result = useMemo(() => {
    const bwHz = Math.max(0, (parseFloat(bandwidthKhz) || 0) * 1000);
    const db = parseFloat(snrDb) || 0;
    const m = Math.max(2, parseInt(levelsM, 10) || 2);

    const snrLinear = Math.pow(10, db / 10);
    const shannonBps = bwHz * Math.log2(1 + snrLinear);
    const nyquistBps = 2 * bwHz * Math.log2(m);

    return {
      snrLinear: snrLinear.toFixed(1),
      shannonKbps: (shannonBps / 1000).toFixed(2),
      nyquistKbps: (nyquistBps / 1000).toFixed(2),
    };
  }, [bandwidthKhz, snrDb, levelsM]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Shannon-Hartley &amp; Nyquist Bitrate Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Shannon Channel Capacity (<span className="font-mono">C = B·log₂(1 + SNR)</span>) and Nyquist Noiseless Bitrate (<span className="font-mono">2B·log₂M</span>) for Computer Networks.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Radio className="h-4 w-4 text-primary" />
            Channel Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Bandwidth B (kHz)</label>
              <Input type="number" step="any" min={0} value={bandwidthKhz} onChange={(e) => setBandwidthKhz(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">SNR (dB)</label>
              <Input type="number" step="any" value={snrDb} onChange={(e) => setSnrDb(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Signal Levels M (Nyquist)</label>
              <Input type="number" min={2} value={levelsM} onChange={(e) => setLevelsM(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Shannon Capacity (C)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.shannonKbps} kbps</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Nyquist Bitrate</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.nyquistKbps} kbps</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Linear SNR (10^(dB/10))</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.snrLinear}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="channel-capacity-calculator"
        title="How to Use the Shannon & Nyquist Bitrate Calculator"
        steps={[
          "Enter Channel Bandwidth in kHz and Signal-to-Noise Ratio in dB.",
          "Enter Signal Levels M (e.g. 2, 4, 8) for Nyquist rate.",
          "Read Shannon Capacity, Nyquist Bitrate, and Linear SNR.",
        ]}
        faqs={[
          {
            question: "How is SNR in dB converted to linear SNR?",
            answer: "SNR_linear = 10^(SNR_dB / 10). For example, 30 dB = 1000.",
          },
          {
            question: "What is the difference between Shannon and Nyquist?",
            answer: "Nyquist gives the theoretical limit for a noiseless channel, while Shannon models a noisy channel.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/download-time-calculator", label: "Download Time Calculator" },
          { href: "/tools/subnet-calculator", label: "IPv4 Subnet Calculator" },
          { href: "/tools/base-converter", label: "Binary / Hex Base Converter" },
        ]}
      />
    </div>
  );
}
