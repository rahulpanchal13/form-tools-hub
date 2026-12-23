"use client";

import { useMemo, useState } from "react";
import { ShieldAlert } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function mod2Div(dividendBits: string, divisorBits: string): string {
  const n = divisorBits.length;
  const arr = dividendBits.split("").map(Number);
  const div = divisorBits.split("").map(Number);

  for (let i = 0; i <= arr.length - n; i++) {
    if (arr[i] === 1) {
      for (let j = 0; j < n; j++) {
        arr[i + j] = arr[i + j] ^ div[j];
      }
    }
  }
  return arr.slice(arr.length - (n - 1)).join("");
}

export default function CrcFrameCalculatorPage() {
  const [dataBits, setDataBits] = useState("1011001");
  const [generatorBits, setGeneratorBits] = useState("1101");

  const result = useMemo(() => {
    const data = dataBits.replace(/[^01]/g, "");
    const gen = generatorBits.replace(/[^01]/g, "").replace(/^0+/, "");
    if (!data || gen.length < 2) {
      return { valid: false, padded: "", crc: "—", frame: "—" };
    }
    const zeros = "0".repeat(gen.length - 1);
    const padded = data + zeros;
    const crc = mod2Div(padded, gen);
    return {
      valid: true,
      padded,
      crc,
      frame: data + crc,
    };
  }, [dataBits, generatorBits]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          CRC (Cyclic Redundancy Check) Frame Generator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Perform Modulo-2 XOR division to compute the CRC Remainder and Transmitted Frame.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ShieldAlert className="h-4 w-4 text-primary" />
              Binary Inputs
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Data Bits</label>
              <Input className="font-mono" value={dataBits} onChange={(e) => setDataBits(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Generator Polynomial Bits (degree ≥ 1)</label>
              <Input className="font-mono" value={generatorBits} onChange={(e) => setGeneratorBits(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">CRC Output</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">CRC Remainder</div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-primary">{result.crc}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Transmitted Codeword (Data + CRC)</div>
              <div className="mt-1 break-all font-mono text-lg font-bold text-foreground">{result.frame}</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="crc-frame-calculator"
        title="How CRC Error Detection Works"
        steps={[
          "Enter binary Data Bits and the Generator Polynomial bitstring (e.g., x³+x²+1 → 1101).",
          "Append (k−1) zeros, divide using XOR (Modulo-2), and append the CRC remainder to form the frame.",
        ]}
        faqs={[
          {
            question: "How does the receiver verify the CRC?",
            answer: "The receiver divides the transmitted codeword by the same generator; a zero remainder means no detected error.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/parity-checksum-calculator", label: "Parity & Hamming Distance Calc" },
          { href: "/tools/network-delay-calculator", label: "Network Delay & BDP Calc" },
        ]}
      />
    </div>
  );
}
