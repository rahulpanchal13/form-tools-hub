"use client";

import { useState } from "react";
import { Printer } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function RentReceiptPage() {
  const [form, setForm] = useState({
    receiptNo: "RR-2026-01",
    date: "01-12-2026",
    tenantName: "XYZ",
    landlordName: "ABC",
    landlordPan: "",
    monthlyRent: "12000",
    period: "December 2026",
    paymentMode: "UPI / Bank Transfer",
    address: "Flat No. 101, Your Building, Your City, State",
  });

  function update(key: keyof typeof form, val: string) {
    setForm((prev) => ({ ...prev, [key]: val }));
  }

  const formattedRent = Number(form.monthlyRent || 0).toLocaleString("en-IN");

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            HRA Rent Receipt PDF Generator
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Create a clean, printable rent receipt for HRA tax exemption or office
            submission in 1 minute.
          </p>
        </div>
        <Button type="button" size="lg" onClick={() => window.print()}>
          <Printer className="h-4 w-4" />
          Print / Save as PDF
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="no-print">
          <CardHeader>
            <CardTitle>Enter Receipt Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Receipt No.</Label>
                <Input
                  value={form.receiptNo}
                  onChange={(e) => update("receiptNo", e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label>Receipt Date</Label>
                <Input
                  value={form.date}
                  onChange={(e) => update("date", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Tenant / Employee Name</Label>
                <Input
                  value={form.tenantName}
                  onChange={(e) => update("tenantName", e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label>Monthly Rent (₹)</Label>
                <Input
                  type="number"
                  value={form.monthlyRent}
                  onChange={(e) => update("monthlyRent", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Landlord Name</Label>
                <Input
                  value={form.landlordName}
                  onChange={(e) => update("landlordName", e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label>Landlord PAN (Optional)</Label>
                <Input
                  value={form.landlordPan}
                  onChange={(e) => update("landlordPan", e.target.value)}
                  placeholder="ABCDE1234F"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Rent Period (Month/Quarter)</Label>
                <Input
                  value={form.period}
                  onChange={(e) => update("period", e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label>Payment Mode</Label>
                <Input
                  value={form.paymentMode}
                  onChange={(e) => update("paymentMode", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label>Rented Property Address</Label>
              <Textarea
                rows={2}
                value={form.address}
                onChange={(e) => update("address", e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Printable White Paper Receipt */}
        <div className="rounded-xl border-2 border-border bg-card p-8 text-foreground shadow-xs print:border-slate-300 print:bg-white print:text-slate-900">
          <div className="flex items-start justify-between border-b-2 border-foreground/80 pb-4 print:border-slate-900">
            <div>
              <h2 className="text-xl font-bold uppercase tracking-wide">RENT RECEIPT</h2>
              <p className="text-xs text-muted-foreground print:text-slate-600">For HRA / Residential Rent Purpose</p>
            </div>
            <div className="text-right text-xs">
              <p>
                <strong>Receipt No:</strong> {form.receiptNo}
              </p>
              <p>
                <strong>Date:</strong> {form.date}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-foreground/90 print:text-slate-800">
            <p>
              Received a sum of <strong>₹{formattedRent}/-</strong> from{" "}
              <strong>{form.tenantName}</strong> towards rent of the residential property
              located at:
            </p>
            <p className="rounded-md bg-muted p-3 text-xs font-medium text-foreground/80 print:bg-slate-100 print:text-slate-700">
              {form.address}
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <p>
                <strong>Rent Period:</strong> {form.period}
              </p>
              <p>
                <strong>Payment Mode:</strong> {form.paymentMode}
              </p>
              {form.landlordPan && (
                <p>
                  <strong>Landlord PAN:</strong> {form.landlordPan.toUpperCase()}
                </p>
              )}
            </div>
          </div>

          <div className="mt-12 flex items-end justify-between border-t border-border pt-6 print:border-slate-200">
            <div className="flex h-14 w-24 items-center justify-center border border-dashed border-border text-center text-[10px] text-muted-foreground print:border-slate-400 print:text-slate-500">
              Revenue Stamp
              <br />
              (If Cash &gt; ₹5,000)
            </div>
            <div className="text-right text-xs">
              <div className="mb-6 border-b border-border pb-1 text-muted-foreground print:border-slate-400 print:text-slate-400">
                Signature
              </div>
              <p className="font-bold text-foreground print:text-slate-900">{form.landlordName}</p>
              <p className="text-muted-foreground print:text-slate-600">(Landlord / Owner)</p>
            </div>
          </div>
        </div>
      </div>

      <div className="no-print">
        <AdSlot variant="banner" />
        <SeoContentSection
          toolId="rent-receipt"
          title="How to Generate an HRA Rent Receipt PDF"
          steps={[
            "Enter Receipt No., Date, Tenant Name, Monthly Rent, and Landlord Name.",
            "Add Landlord PAN if annual rent exceeds ₹1,00,000 (required for HRA claim).",
            "Click 'Print / Save as PDF' and select 'Save as PDF'.",
          ]}
          faqs={[
            {
              question: "When is Landlord PAN mandatory on a rent receipt?",
              answer:
                "Under Indian Income Tax rules, Landlord PAN is required if total annual rent exceeds ₹1,00,000 (more than ₹8,333/month).",
            },
            {
              question: "Is my rent or PAN data saved anywhere?",
              answer:
                "No. Everything stays strictly inside your browser tab.",
            },
          ]}
          relatedLinks={[
            { href: "/tools/salary-calculator", label: "Salary Calculator" },
            { href: "/tools/biodata-maker", label: "Biodata PDF Maker" },
            { href: "/tools/pdf-merger", label: "PDF Merger" },
          ]}
        />
      </div>
    </div>
  );
}
