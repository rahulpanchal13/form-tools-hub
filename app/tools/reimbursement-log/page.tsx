"use client";

import { useState } from "react";
import { Download, Plus, Printer, ReceiptText, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface ClaimRow {
  id: string;
  date: string;
  desc: string;
  amount: string;
}

const INITIAL_CLAIMS: ClaimRow[] = [
  { id: "cl1", date: "2026-12-18", desc: "Inter-city Bus Ticket (Hackathon Travel)", amount: "450" },
  { id: "cl2", date: "2026-12-19", desc: "Project Prototype Components & Printouts", amount: "320" },
];

export default function ReimbursementLogPage() {
  const [eventTitle, setEventTitle] = useState("State Hackathon — Student Travel Claim");
  const [claims, setClaims] = useState<ClaimRow[]>(INITIAL_CLAIMS);
  const [date, setDate] = useState("2026-12-23");
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");

  const addClaim = () => {
    if (!desc.trim() || !amount) return;
    setClaims([...claims, { id: `cl-${Date.now()}`, date, desc: desc.trim(), amount }]);
    setDesc("");
    setAmount("");
  };

  const removeClaim = (id: string) => {
    setClaims(claims.filter((c) => c.id !== id));
  };

  const total = claims.reduce((sum, c) => sum + (parseFloat(c.amount) || 0), 0);

  const exportCsv = () => {
    const lines = [
      "Date,Description,Amount (INR)",
      ...claims.map((c) => `${c.date},"${c.desc.replace(/"/g, '""')}",${c.amount}`),
      `,Total Claim,${total.toFixed(2)}`,
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "student-expense-claim.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            College Event &amp; Hackathon Expense Claim Log
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Log travel, print, and registration bills for Hackathons, NCC, or Industrial Visits and export a clean claim PDF or CSV.
          </p>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={exportCsv}>
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
          <Button type="button" onClick={() => window.print()}>
            <Printer className="mr-2 h-4 w-4" />
            Print PDF
          </Button>
        </div>
      </div>

      <Card className="print:border-none print:shadow-none">
        <CardHeader className="print:hidden">
          <CardTitle className="flex items-center gap-2 text-base">
            <ReceiptText className="h-4 w-4 text-primary" />
            Add Expense Item
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input value={eventTitle} onChange={(e) => setEventTitle(e.target.value)} className="font-semibold print:border-none print:p-0 print:text-lg" />

          <div className="grid gap-3 sm:grid-cols-4 print:hidden">
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            <Input
              placeholder="Expense Description"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="sm:col-span-2"
            />
            <div className="flex gap-2">
              <Input type="number" min={0} placeholder="₹" value={amount} onChange={(e) => setAmount(e.target.value)} />
              <Button type="button" onClick={addClaim} className="shrink-0">
                <Plus className="mr-1 h-4 w-4" />
                Add
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="py-2 pr-3">Date</th>
                  <th className="py-2 pr-3">Description</th>
                  <th className="py-2 pr-3 text-right">Amount (₹)</th>
                  <th className="py-2 text-right print:hidden">Del</th>
                </tr>
              </thead>
              <tbody>
                {claims.map((c) => (
                  <tr key={c.id} className="border-b border-border/60">
                    <td className="py-2 pr-3 font-mono text-xs">{c.date}</td>
                    <td className="py-2 pr-3">{c.desc}</td>
                    <td className="py-2 pr-3 text-right font-mono font-semibold">₹{c.amount}</td>
                    <td className="py-2 text-right print:hidden">
                      <Button type="button" variant="ghost" size="icon" onClick={() => removeClaim(c.id)} aria-label="Delete">
                        <Trash2 className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </td>
                  </tr>
                ))}
                <tr className="border-t-2 border-border font-bold">
                  <td colSpan={2} className="py-3 text-right pr-3">
                    Total Claim Amount:
                  </td>
                  <td className="py-3 pr-3 text-right font-mono text-lg text-primary">₹{total.toFixed(2)}</td>
                  <td className="print:hidden" />
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="print:hidden space-y-6">
        <AdSlot variant="banner" />
        <SeoContentSection
          toolId="reimbursement-log"
          title="How to Prepare a Student Expense Claim"
          steps={[
            "Enter the Event / Trip Title at the top.",
            "Add each bill with Date, Description, and Amount in ₹.",
            "Click Export CSV or Print PDF to attach with your original receipts.",
          ]}
          faqs={[
            {
              question: "Is any receipt data uploaded to a server?",
              answer: "No, everything is processed 100% locally in your browser.",
            },
            {
              question: "Need an On-Duty attendance letter too?",
              answer: "Use our Hackathon / NCC / Sports On-Duty (OD) Leave Maker.",
            },
          ]}
          relatedLinks={[
            { href: "/tools/event-duty-leave-maker", label: "On-Duty (OD) Leave Letter" },
            { href: "/tools/expense-splitter", label: "Group Expense Splitter" },
            { href: "/tools/rent-receipt", label: "Rent Receipt Generator" },
          ]}
        />
      </div>
    </div>
  );
}
