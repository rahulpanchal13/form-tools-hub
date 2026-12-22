"use client";

import { useMemo, useState } from "react";
import { Network } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function ipToInt(ip: string): number | null {
  const parts = ip.trim().split(".");
  if (parts.length !== 4) return null;
  let num = 0;
  for (const p of parts) {
    if (!/^\d+$/.test(p)) return null;
    const oct = Number(p);
    if (oct < 0 || oct > 255) return null;
    num = (num << 8) | oct;
  }
  return num >>> 0;
}

function intToIp(n: number): string {
  return [
    (n >>> 24) & 255,
    (n >>> 16) & 255,
    (n >>> 8) & 255,
    n & 255,
  ].join(".");
}

export default function SubnetCalculatorPage() {
  const [ipStr, setIpStr] = useState("192.168.1.10");
  const [cidr, setCidr] = useState("24");

  const stats = useMemo(() => {
    const ipInt = ipToInt(ipStr);
    const prefix = Math.min(32, Math.max(0, Math.floor(Number(cidr) || 0)));
    if (ipInt === null) return null;

    const maskInt = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
    const netInt = (ipInt & maskInt) >>> 0;
    const broadInt = (netInt | (~maskInt >>> 0)) >>> 0;
    const totalIps = Math.pow(2, 32 - prefix);
    const usableHosts = prefix >= 31 ? 0 : Math.max(0, totalIps - 2);
    const firstHost = prefix >= 31 ? "N/A" : intToIp((netInt + 1) >>> 0);
    const lastHost = prefix >= 31 ? "N/A" : intToIp((broadInt - 1) >>> 0);

    return {
      network: intToIp(netInt),
      broadcast: intToIp(broadInt),
      mask: intToIp(maskInt),
      wildcard: intToIp((~maskInt) >>> 0),
      firstHost,
      lastHost,
      totalIps,
      usableHosts,
      prefix,
    };
  }, [ipStr, cidr]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          IPv4 Subnet &amp; CIDR Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter any IPv4 address and CIDR prefix (/0 to /32) to compute Network
          Address, Broadcast Address, Subnet Mask, and Usable Host Range.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Network className="h-4 w-4 text-primary" />
            IPv4 &amp; CIDR Input
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="sub-ip">IPv4 Address</Label>
              <Input
                id="sub-ip"
                value={ipStr}
                onChange={(e) => setIpStr(e.target.value)}
                placeholder="192.168.1.10"
                className="font-mono"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="sub-cidr">CIDR Prefix (/0–/32)</Label>
              <Input
                id="sub-cidr"
                type="number"
                min={0}
                max={32}
                value={cidr}
                onChange={(e) => setCidr(e.target.value)}
                className="font-mono"
              />
            </div>
          </div>

          {!stats ? (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
              Enter a valid IPv4 address (e.g. 192.168.1.10).
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { label: "Network Address", val: `${stats.network}/${stats.prefix}` },
                { label: "Broadcast Address", val: stats.broadcast },
                { label: "Subnet Mask", val: stats.mask },
                { label: "Wildcard Mask", val: stats.wildcard },
                {
                  label: "Usable Host Range",
                  val:
                    stats.firstHost === "N/A"
                      ? "N/A"
                      : `${stats.firstHost} – ${stats.lastHost}`,
                },
                {
                  label: "Usable Hosts (Total IPs)",
                  val: `${stats.usableHosts.toLocaleString()} (${stats.totalIps.toLocaleString()})`,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-border bg-muted/30 p-3"
                >
                  <div className="text-xs text-muted-foreground">{item.label}</div>
                  <div className="mt-0.5 font-mono text-sm font-bold text-foreground">
                    {item.val}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="subnet-calculator"
        title="How to Calculate IPv4 Subnets & Host Ranges"
        steps={[
          "Enter an IPv4 address (e.g. 192.168.1.10 or 10.0.0.1).",
          "Enter the CIDR prefix length (e.g. 24 for /24 or 26 for /26).",
          "View Network ID, Broadcast IP, Subnet Mask, and Usable Host Range instantly.",
        ]}
        faqs={[
          {
            question: "Why are 2 addresses subtracted from total IPs for usable hosts?",
            answer:
              "The first IP is reserved for the Network Address and the last IP is reserved for the Broadcast Address.",
          },
          {
            question: "What is the subnet mask for /24?",
            answer: "A /24 prefix corresponds to 255.255.255.0 with 254 usable hosts.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/base-converter", label: "Binary / Hex Converter" },
          { href: "/tools/ascii-converter", label: "ASCII & Binary Text" },
          { href: "/tools/truth-table", label: "Truth Table Generator" },
        ]}
      />
    </div>
  );
}
