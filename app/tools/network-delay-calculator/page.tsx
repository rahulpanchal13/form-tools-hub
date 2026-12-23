"use client";

import { useMemo, useState } from "react";
import { Network } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function NetworkDelayCalculatorPage() {
  const [packetBytes, setPacketBytes] = useState("1500"); // Bytes
  const [bandwidthMbps, setBandwidthMbps] = useState("100"); // Mbps
  const [distanceKm, setDistanceKm] = useState("500"); // km
  const [speedKmPerSec, setSpeedKmPerSec] = useState("200000"); // 2e5 km/s fiber

  const result = useMemo(() => {
    const bits = Math.max(0, parseFloat(packetBytes) || 0) * 8;
    const bps = Math.max(1e-6, (parseFloat(bandwidthMbps) || 1) * 1e6);
    const dist = Math.max(0, parseFloat(distanceKm) || 0);
    const speed = Math.max(1e-6, parseFloat(speedKmPerSec) || 200000);

    const txMs = (bits / bps) * 1000;
    const propMs = (dist / speed) * 1000;
    const totalMs = txMs + propMs;
    const bdpBits = bps * (propMs / 1000);
    const bdpKb = bdpBits / 8 / 1024;

    return {
      txMs: txMs.toFixed(4),
      propMs: propMs.toFixed(4),
      totalMs: totalMs.toFixed(4),
      bdpBits: Math.round(bdpBits).toLocaleString(),
      bdpKb: bdpKb.toFixed(2),
    };
  }, [packetBytes, bandwidthMbps, distanceKm, speedKmPerSec]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Network Transmission &amp; Propagation Delay Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Transmission Delay (<span className="font-mono">L/R</span>), Propagation Delay (<span className="font-mono">d/s</span>), and Bandwidth-Delay Product (BDP).
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Network className="h-4 w-4 text-primary" />
              Link &amp; Packet Parameters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Packet Size (Bytes)</label>
                <Input type="number" min={1} value={packetBytes} onChange={(e) => setPacketBytes(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Bandwidth R (Mbps)</label>
                <Input type="number" min={0.1} step="0.5" value={bandwidthMbps} onChange={(e) => setBandwidthMbps(e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Link Distance d (km)</label>
                <Input type="number" min={0} value={distanceKm} onChange={(e) => setDistanceKm(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Propagation Speed (km/s)</label>
                <Input type="number" min={1} value={speedKmPerSec} onChange={(e) => setSpeedKmPerSec(e.target.value)} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Delay &amp; BDP Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Total Link Delay (T_tx + T_prop)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.totalMs} ms</div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Transmission (L/R)</div>
                <div className="font-bold text-foreground">{result.txMs} ms</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Propagation (d/s)</div>
                <div className="font-bold text-foreground">{result.propMs} ms</div>
              </div>
              <div className="col-span-2 rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Bandwidth-Delay Product (R × T_prop)</div>
                <div className="font-bold text-foreground">
                  {result.bdpBits} bits ({result.bdpKb} KB)
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="network-delay-calculator"
        title="How to Calculate Network Delay & BDP"
        steps={[
          "Enter packet size in Bytes (1 Byte = 8 bits) and link bandwidth in Mbps.",
          "Enter distance in km and signal speed (typically 200,000 km/s in optical fiber).",
        ]}
        faqs={[
          {
            question: "Why is Bandwidth-Delay Product important in TCP?",
            answer: "BDP tells you how many bits can be 'in flight' on the wire; optimal TCP window size should be at least equal to BDP.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/subnet-cidr-calculator", label: "IPv4 Subnet & CIDR Calculator" },
          { href: "/tools/cpu-scheduling-calculator", label: "OS CPU Scheduling (FCFS & SJF)" },
        ]}
      />
    </div>
  );
}
