"use client";

import { useMemo, useState } from "react";
import { KeyRound } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function decodeBase64Url(part: string): string {
  const b64 = part.replace(/-/g, "+").replace(/_/g, "/");
  const padded = b64 + "=".repeat((4 - (b64.length % 4)) % 4);
  const bin = atob(padded);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

const SAMPLE_JWT =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJzdHVkZW50XzEwMSIsIm5hbWUiOiJTdHVkZW50IERlbW8iLCJyb2xlIjoic3R1ZGVudCIsImlhdCI6MTcwMDAwMDAwMH0.signature_placeholder";

export default function JwtDecoderCheckerPage() {
  const [token, setToken] = useState(SAMPLE_JWT);

  const decoded = useMemo(() => {
    const parts = token.trim().split(".");
    if (parts.length < 2) {
      return { valid: false, header: "", payload: "", expInfo: "Invalid JWT format (expected 3 dot-separated parts)" };
    }
    try {
      const headerObj = JSON.parse(decodeBase64Url(parts[0]));
      const payloadObj = JSON.parse(decodeBase64Url(parts[1]));
      let expInfo = "No 'exp' claim present";
      if (typeof payloadObj.exp === "number") {
        const expMs = payloadObj.exp * 1000;
        const expired = Date.now() > expMs;
        expInfo = `${expired ? "Expired" : "Valid"} (${new Date(expMs).toISOString()})`;
      }
      return {
        valid: true,
        header: JSON.stringify(headerObj, null, 2),
        payload: JSON.stringify(payloadObj, null, 2),
        expInfo,
      };
    } catch {
      return { valid: false, header: "", payload: "", expInfo: "Unable to Base64Url-decode JSON" };
    }
  }, [token]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Offline JWT Token Decoder &amp; Expiry Checker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Inspect JWT Header, Payload, and <span className="font-mono">exp</span> timestamp 100% locally in your browser.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <KeyRound className="h-4 w-4 text-primary" />
            Paste JWT String
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <textarea
            rows={3}
            value={token}
            onChange={(e) => setToken(e.target.value)}
            className="w-full rounded-lg border border-border bg-background p-2.5 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <div className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
            Expiry Status: <span className="font-semibold text-foreground">{decoded.expInfo}</span>
          </div>
        </CardContent>
      </Card>

      {decoded.valid && (
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Header</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="overflow-x-auto rounded-lg bg-muted/30 p-3 font-mono text-xs">{decoded.header}</pre>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Payload Claims</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="overflow-x-auto rounded-lg bg-muted/30 p-3 font-mono text-xs">{decoded.payload}</pre>
            </CardContent>
          </Card>
        </div>
      )}

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="jwt-decoder-checker"
        title="How JWT Decoding Works Safely Offline"
        steps={[
          "Paste any 3-part JWT (header.payload.signature) into the box above.",
          "Decoding runs purely in client-side JavaScript without transmitting tokens anywhere.",
        ]}
        faqs={[
          {
            question: "Does decoding verify the cryptographic signature?",
            answer: "No, Base64Url decoding only inspects Header and Payload claims; signature verification requires your server secret or public key.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/base64-encoder", label: "Base64 Encoder & Decoder" },
          { href: "/tools/json-formatter", label: "JSON Formatter & Validator" },
        ]}
      />
    </div>
  );
}
