"use client";

import { useMemo, useState } from "react";
import { Globe } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Ipv4ClassCheckerPage() {
  const [ipText, setIpText] = useState("192.168.1.25");

  const info = useMemo(() => {
    const parts = ipText.trim().split(".").map((s) => Number(s));
    const valid =
      parts.length === 4 &&
      parts.every((n) => Number.isInteger(n) && n >= 0 && n <= 255);

    if (!valid) {
      return { valid: false, ipClass: "Invalid", scope: "—", bin: "—", defaultMask: "—" };
    }

    const [a, b] = parts;
    let ipClass = "Class E (Experimental)";
    let defaultMask = "Reserved";
    if (a <= 127) {
      ipClass = "Class A";
      defaultMask = "255.0.0.0 (/8)";
    } else if (a <= 191) {
      ipClass = "Class B";
      defaultMask = "255.255.0.0 (/16)";
    } else if (a <= 223) {
      ipClass = "Class C";
      defaultMask = "255.255.255.0 (/24)";
    } else if (a <= 239) {
      ipClass = "Class D (Multicast)";
      defaultMask = "Multicast";
    }

    let scope = "Public Routable";
    if (a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)) {
      scope = "Private (RFC 1918)";
    } else if (a === 127) {
      scope = "Loopback (127.0.0.0/8)";
    } else if (a === 169 && b === 254) {
      scope = "APIPA / Link-Local";
    } else if (a >= 224) {
      scope = "Multicast / Reserved";
    }

    const bin = parts.map((n) => n.toString(2).padStart(8, "0")).join(".");
    return { valid: true, ipClass, scope, bin, defaultMask };
  }, [ipText]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          IPv4 Class, Private/Public &amp; Binary Checker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Inspect any IPv4 address for Classful category, RFC 1918 scope, default mask, and 32-bit binary form.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Globe className="h-4 w-4 text-primary" />
            IPv4 Address
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input className="font-mono" value={ipText} onChange={(e) => setIpText(e.target.value)} />
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Class &amp; Default Mask</div>
              <div className="mt-1 text-xl font-extrabold text-primary">{info.ipClass}</div>
              <div className="text-xs text-muted-foreground">{info.defaultMask}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Address Scope</div>
              <div className="mt-1 text-xl font-extrabold text-foreground">{info.scope}</div>
            </div>
            <div className="sm:col-span-2 rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">32-Bit Binary</div>
              <div className="mt-1 break-all font-mono text-base font-bold text-foreground">{info.bin}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="ipv4-class-checker"
        title="How IPv4 Classes & Private Ranges Are Identified"
        steps={[
          "Enter a dotted-quad IPv4 address like 192.168.1.25 or 10.0.0.1.",
          "First octet determines Class A (0–127), B (128–191), C (192–223), D (224–239), E (240–255).",
        ]}
        faqs={[
          {
            question: "What are the RFC 1918 Private IPv4 ranges?",
            answer: "10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/subnet-calculator", label: "IPv4 Subnet & CIDR Calculator" },
          { href: "/tools/network-delay-calculator", label: "Network Delay & BDP Calc" },
        ]}
      />
    </div>
  );
}
