"use client";

import { useMemo, useState } from "react";
import { Users, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface MemberRow {
  name: string;
  paid: number;
}

export default function ExpenseSplitterPage() {
  const [members, setMembers] = useState<MemberRow[]>([
    { name: "Member 1", paid: 1200 },
    { name: "Member 2", paid: 450 },
    { name: "Member 3", paid: 150 },
  ]);

  const summary = useMemo(() => {
    const count = members.length;
    const total = members.reduce((acc, m) => acc + (Number(m.paid) || 0), 0);
    const share = count > 0 ? total / count : 0;

    const debtors = members
      .map((m) => ({ name: m.name || "Member", diff: (Number(m.paid) || 0) - share }))
      .filter((x) => x.diff < -0.01)
      .map((x) => ({ name: x.name, owes: -x.diff }))
      .sort((a, b) => b.owes - a.owes);

    const creditors = members
      .map((m) => ({ name: m.name || "Member", diff: (Number(m.paid) || 0) - share }))
      .filter((x) => x.diff > 0.01)
      .map((x) => ({ name: x.name, gets: x.diff }))
      .sort((a, b) => b.gets - a.gets);

    const settlements: { from: string; to: string; amount: number }[] = [];
    let i = 0;
    let j = 0;
    while (i < debtors.length && j < creditors.length) {
      const amt = Math.min(debtors[i].owes, creditors[j].gets);
      if (amt > 0.01) {
        settlements.push({
          from: debtors[i].name,
          to: creditors[j].name,
          amount: amt,
        });
      }
      debtors[i].owes -= amt;
      creditors[j].gets -= amt;
      if (debtors[i].owes < 0.01) i++;
      if (creditors[j].gets < 0.01) j++;
    }

    return { total, share, settlements };
  }, [members]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Hostel &amp; Group Project Expense Splitter
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter how much each roommate or teammate paid, and instantly see the
          per-person share and exact &ldquo;Who Pays Whom&rdquo; settlements.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2 text-base">
            <Users className="h-4 w-4 text-primary" />
            Group Members &amp; Amounts Paid
          </CardTitle>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() =>
              setMembers((prev) => [
                ...prev,
                { name: `Member ${prev.length + 1}`, paid: 0 },
              ])
            }
          >
            <Plus className="h-3.5 w-3.5" />
            Add Member
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-12 gap-2 px-1 text-xs font-semibold text-muted-foreground">
            <span className="col-span-6">Name</span>
            <span className="col-span-5">Amount Paid (₹)</span>
            <span className="col-span-1" />
          </div>

          {members.map((m, idx) => (
            <div key={idx} className="grid grid-cols-12 items-center gap-2">
              <Input
                value={m.name}
                onChange={(e) => {
                  const copy = [...members];
                  copy[idx].name = e.target.value;
                  setMembers(copy);
                }}
                className="col-span-6 h-9 text-sm"
              />
              <Input
                type="number"
                min={0}
                value={m.paid}
                onChange={(e) => {
                  const copy = [...members];
                  copy[idx].paid = Math.max(0, Number(e.target.value) || 0);
                  setMembers(copy);
                }}
                className="col-span-5 h-9 text-sm"
              />
              <Button
                type="button"
                size="icon"
                variant="ghost"
                disabled={members.length <= 2}
                onClick={() =>
                  setMembers((prev) => prev.filter((_, i) => i !== idx))
                }
                className="col-span-1 h-8 w-8 text-muted-foreground hover:text-destructive"
                aria-label="Remove member"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          ))}

          <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-muted/40 p-4 text-center">
            <div>
              <div className="text-xs text-muted-foreground">Total Group Spend</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">
                ₹{summary.total.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Equal Share / Person</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">
                ₹{summary.share.toFixed(2)}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-muted-foreground">
              Settlements (Who Pays Whom)
            </div>
            {summary.settlements.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Everyone has paid an equal share!
              </p>
            ) : (
              summary.settlements.map((s, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm"
                >
                  <span>
                    <span className="font-bold text-foreground">{s.from}</span> pays{" "}
                    <span className="font-bold text-foreground">{s.to}</span>
                  </span>
                  <span className="font-extrabold text-primary">
                    ₹{s.amount.toFixed(2)}
                  </span>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="expense-splitter"
        title="How to Split Hostel & Group Expenses"
        steps={[
          "Add all roommates or project teammates and enter how much each person paid.",
          "Check the Equal Share per person calculated automatically.",
          "Follow the Who Pays Whom list to settle balances in the fewest transfers.",
        ]}
        faqs={[
          {
            question: "Does it minimize the number of transactions?",
            answer:
              "Yes, it matches the highest debtor with the highest creditor to minimize transfers.",
          },
          {
            question: "Do I need to install an app or sign in?",
            answer:
              "No, it works instantly in your browser with zero sign-up.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/hostel-budget", label: "Hostel Budget Tracker" },
          { href: "/tools/sip-calculator", label: "Student SIP Calc" },
          { href: "/tools/qr-generator", label: "UPI QR Generator" },
        ]}
      />
    </div>
  );
}
