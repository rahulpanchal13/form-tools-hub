"use client";

import { useMemo, useState } from "react";
import { Cpu } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function CacheMappingCalculatorPage() {
  const [memMb, setMemMb] = useState("64"); // MB
  const [cacheKb, setCacheKb] = useState("32"); // KB
  const [blockBytes, setBlockBytes] = useState("64"); // Bytes
  const [ways, setWays] = useState("4"); // 1 = Direct, k = k-way, 0 = Fully Assoc

  const result = useMemo(() => {
    const memBytes = Math.max(1, (parseFloat(memMb) || 1) * 1024 * 1024);
    const cacheBytes = Math.max(1, (parseFloat(cacheKb) || 1) * 1024);
    const blkBytes = Math.max(1, parseFloat(blockBytes) || 64);
    const k = Math.max(0, parseInt(ways, 10) || 1);

    const addrBits = Math.ceil(Math.log2(memBytes));
    const offsetBits = Math.ceil(Math.log2(blkBytes));
    const totalBlocks = Math.max(1, cacheBytes / blkBytes);
    const numSets = k === 0 ? 1 : Math.max(1, totalBlocks / k);
    const indexBits = k === 0 ? 0 : Math.ceil(Math.log2(numSets));
    const tagBits = Math.max(0, addrBits - indexBits - offsetBits);

    return {
      addrBits,
      offsetBits,
      indexBits,
      tagBits,
      numSets: Math.round(numSets).toLocaleString(),
      totalBlocks: Math.round(totalBlocks).toLocaleString(),
    };
  }, [memMb, cacheKb, blockBytes, ways]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Cache Memory Mapping (Tag / Index / Offset)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Physical Address bit-split for Direct-Mapped, <span className="font-mono">k</span>-Way Set-Associative, and Fully Associative caches.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Cpu className="h-4 w-4 text-primary" />
              Memory &amp; Cache Geometry
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Main Memory (MB)</label>
              <Input type="number" min={1} value={memMb} onChange={(e) => setMemMb(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Cache Size (KB)</label>
              <Input type="number" min={1} value={cacheKb} onChange={(e) => setCacheKb(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Block Size (Bytes)</label>
              <Input type="number" min={1} value={blockBytes} onChange={(e) => setBlockBytes(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Associativity (1=Direct, 0=Full)</label>
              <Input type="number" min={0} value={ways} onChange={(e) => setWays(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Address Bit Breakdown ({result.addrBits}-bit)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-border bg-primary/10 p-3">
                <div className="text-xs text-muted-foreground">Tag Bits</div>
                <div className="text-2xl font-extrabold text-primary">{result.tagBits}</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Index Bits</div>
                <div className="text-2xl font-extrabold text-foreground">{result.indexBits}</div>
              </div>
              <div className="rounded-xl border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Offset Bits</div>
                <div className="text-2xl font-extrabold text-foreground">{result.offsetBits}</div>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-muted/20 p-3 text-xs text-muted-foreground">
              Cache Blocks: {result.totalBlocks} | Sets: {result.numSets}
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="cache-mapping-calculator"
        title="How Cache Address Mapping Bits Are Calculated"
        steps={[
          "Enter Main Memory (MB), Cache Size (KB), Block Size (Bytes), and Set Associativity.",
          "Offset = log₂(Block Size), Index = log₂(Sets), Tag = Address Bits − Index − Offset.",
        ]}
        faqs={[
          {
            question: "How many Index bits does Fully Associative cache have?",
            answer: "Zero (0 Index bits), because any memory block can map to any cache line.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/x86-address-calculator", label: "8086 Physical Address Calculator" },
          { href: "/tools/page-replacement-calculator", label: "OS Page Replacement (FIFO & LRU)" },
        ]}
      />
    </div>
  );
}
