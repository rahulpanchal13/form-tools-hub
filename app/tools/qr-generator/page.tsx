"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Download, QrCode } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type QrMode = "url" | "upi";

const QR_COLORS = [
  { label: "Black", hex: "#000000" },
  { label: "Royal Blue", hex: "#1d4ed8" },
  { label: "Emerald", hex: "#047857" },
];

export default function QrGeneratorPage() {
  const [mode, setMode] = useState<QrMode>("url");
  const [textValue, setTextValue] = useState("https://form-tools-hub.formseva.workers.dev/");
  const [upiId, setUpiId] = useState("");
  const [upiName, setUpiName] = useState("");
  const [upiAmount, setUpiAmount] = useState("");
  const [qrColor, setQrColor] = useState("#000000");
  const [qrSize, setQrSize] = useState<number>(512);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  const payload =
    mode === "url"
      ? textValue.trim()
      : upiId.trim()
      ? `upi://pay?pa=${encodeURIComponent(upiId.trim())}&pn=${encodeURIComponent(
          upiName.trim() || "Merchant"
        )}${upiAmount.trim() ? `&am=${encodeURIComponent(upiAmount.trim())}` : ""}&cu=INR`
      : "";

  useEffect(() => {
    let cancelled = false;
    async function gen() {
      if (!payload) {
        setQrDataUrl("");
        return;
      }
      try {
        const url = await QRCode.toDataURL(payload, {
          width: qrSize,
          margin: 2,
          color: {
            dark: qrColor,
            light: "#ffffff",
          },
        });
        if (!cancelled) setQrDataUrl(url);
      } catch {
        if (!cancelled) setQrDataUrl("");
      }
    }
    gen();
    return () => {
      cancelled = true;
    };
  }, [payload, qrColor, qrSize]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          QR Code Generator (Link, Resume &amp; UPI QR)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Create crisp, high-resolution QR codes for website links, Google Drive resume
          links, text, or UPI payments — 100% free &amp; no expiry.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>1. Enter QR Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                size="sm"
                variant={mode === "url" ? "default" : "outline"}
                onClick={() => setMode("url")}
              >
                Website / Text / Drive
              </Button>
              <Button
                type="button"
                size="sm"
                variant={mode === "upi" ? "default" : "outline"}
                onClick={() => setMode("upi")}
              >
                UPI Payment QR
              </Button>
            </div>

            {mode === "url" ? (
              <div className="space-y-1.5">
                <Label>Website URL or Text</Label>
                <Textarea
                  rows={4}
                  value={textValue}
                  onChange={(e) => setTextValue(e.target.value)}
                  placeholder="https://example.com or any text"
                />
              </div>
            ) : (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label>UPI ID (e.g. name@okaxis)</Label>
                  <Input
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@upi"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Payee Name</Label>
                  <Input
                    value={upiName}
                    onChange={(e) => setUpiName(e.target.value)}
                    placeholder="Your Name / Shop Name"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Amount (Optional ₹)</Label>
                  <Input
                    type="number"
                    min={0}
                    value={upiAmount}
                    onChange={(e) => setUpiAmount(e.target.value)}
                    placeholder="Leave blank for any amount"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <Label>QR Color</Label>
              <div className="flex flex-wrap gap-2">
                {QR_COLORS.map((c) => (
                  <Button
                    key={c.hex}
                    type="button"
                    size="sm"
                    variant={qrColor === c.hex ? "default" : "outline"}
                    onClick={() => setQrColor(c.hex)}
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-border"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.label}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Resolution</Label>
              <div className="grid grid-cols-3 gap-2">
                {[300, 512, 1024].map((s) => (
                  <Button
                    key={s}
                    type="button"
                    size="sm"
                    variant={qrSize === s ? "default" : "outline"}
                    onClick={() => setQrSize(s)}
                  >
                    {s} px
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle>2. Live QR Preview</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col items-center justify-between space-y-4">
            <div className="flex min-h-[240px] w-full items-center justify-center rounded-xl border border-border bg-muted/40 p-4">
              {qrDataUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={qrDataUrl}
                  alt="Generated QR Code"
                  className="h-56 w-56 rounded-lg border border-border bg-white p-2 shadow-xs"
                />
              ) : (
                <div className="text-center text-muted-foreground">
                  <QrCode className="mx-auto h-10 w-10 opacity-40" />
                  <p className="mt-2 text-xs">Enter URL, text, or UPI ID to generate QR.</p>
                </div>
              )}
            </div>

            {qrDataUrl && (
              <Button variant="success" size="lg" className="w-full" asChild>
                <a href={qrDataUrl} download={`formseva-qr-${qrSize}px.png`}>
                  <Download className="h-4 w-4" />
                  Download QR PNG ({qrSize}×{qrSize})
                </a>
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />

      <SeoContentSection
        toolId="qr-generator"
        title="How to Create a Free QR Code for Links or UPI"
        steps={[
          "Choose 'Website / Text / Drive' or 'UPI Payment QR'.",
          "Enter your link (such as your resume or portfolio URL) or UPI ID.",
          "Pick QR color and resolution (512 px or 1024 px for printing).",
          "Click Download QR PNG — your QR code never expires!",
        ]}
        faqs={[
          {
            question: "Do these QR codes ever expire?",
            answer:
              "No! Static QR codes encode your link or UPI ID directly, so they work forever with zero limits.",
          },
          {
            question: "Is my UPI ID or link saved on any server?",
            answer:
              "No. QR generation runs 100% locally inside your own browser.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/biodata-maker", label: "Biodata PDF Maker" },
          { href: "/tools/pdf-merger", label: "PDF Merger" },
          { href: "/tools/word-counter", label: "Word Counter" },
        ]}
      />
    </div>
  );
}
