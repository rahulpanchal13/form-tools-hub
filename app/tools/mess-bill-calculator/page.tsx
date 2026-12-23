"use client";

import { useMemo, useState } from "react";
import { UtensilsCrossed } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function MessBillCalculatorPage() {
  const [monthlyFee, setMonthlyFee] = useState("3600");
  const [totalDays, setTotalDays] = useState("30");
  const [skippedDays, setSkippedDays] = useState("6");
  const [rebatePct, setRebatePct] = useState("100");
  const [extraGuestMeals, setExtraGuestMeals] = useState("2");
  const [guestMealRate, setGuestMealRate] = useState("70");

  const result = useMemo(() => {
    const fee = Math.max(0, parseFloat(monthlyFee) || 0);
    const days = Math.max(1, parseInt(totalDays, 10) || 30);
    const skipped = Math.min(days, Math.max(0, parseInt(skippedDays, 10) || 0));
    const rebate = Math.min(100, Math.max(0, parseFloat(rebatePct) || 100));
    const extras = Math.max(0, parseInt(extraGuestMeals, 10) || 0);
    const extraRate = Math.max(0, parseFloat(guestMealRate) || 0);

    const perDayCost = fee / days;
    const rebateAmount = skipped * perDayCost * (rebate / 100);
    const extraCharge = extras * extraRate;
    const netPayable = Math.max(0, fee - rebateAmount + extraCharge);

    return {
      perDayCost: perDayCost.toFixed(2),
      rebateAmount: rebateAmount.toFixed(0),
      extraCharge: extraCharge.toFixed(0),
      netPayable: netPayable.toFixed(0),
      activeDays: days - skipped,
    };
  }, [monthlyFee, totalDays, skippedDays, rebatePct, extraGuestMeals, guestMealRate]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Hostel Mess &amp; Tiffin Skip Bill Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate exact hostel mess rebate/refund for skipped days during home visits or vacations, plus any extra guest meal charges.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <UtensilsCrossed className="h-4 w-4 text-primary" />
            Mess &amp; Rebate Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Monthly Mess Fee (₹)</label>
              <Input type="number" min={0} value={monthlyFee} onChange={(e) => setMonthlyFee(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Days in Month</label>
              <Input type="number" min={1} max={31} value={totalDays} onChange={(e) => setTotalDays(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Skipped Days (Mess Off)</label>
              <Input type="number" min={0} value={skippedDays} onChange={(e) => setSkippedDays(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Rebate % Allowed</label>
              <Input type="number" min={0} max={100} value={rebatePct} onChange={(e) => setRebatePct(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Extra / Guest Meals</label>
              <Input type="number" min={0} value={extraGuestMeals} onChange={(e) => setExtraGuestMeals(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Guest Meal Rate (₹)</label>
              <Input type="number" min={0} value={guestMealRate} onChange={(e) => setGuestMealRate(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Net Mess Bill</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">₹{result.netPayable}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Rebate / Refund</div>
              <div className="mt-1 text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                −₹{result.rebateAmount}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Per-Day Rate</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">₹{result.perDayCost}</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Active Mess Days</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.activeDays} days</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="mess-bill-calculator"
        title="How to Calculate Hostel Mess Rebate & Bill"
        steps={[
          "Enter your Monthly Mess / Tiffin Fee (₹) and Days in the Month (28, 30, or 31).",
          "Enter Skipped Days (mess off) and Rebate % (some hostels allow 80%–100% rebate).",
          "Add any Extra or Guest Meals to see your exact Net Payable Mess Bill.",
        ]}
        faqs={[
          {
            question: "Why is Rebate % adjustable?",
            answer:
              "Many college hostels deduct a small fixed establishment charge and refund 80% to 100% of the daily food cost on skipped days.",
          },
          {
            question: "Can I also split hostel light bills and room expenses?",
            answer:
              "Yes, use our Hostel Light Bill Splitter and Group Expense Splitter.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/electricity-bill-calculator", label: "Hostel Light Bill Splitter" },
          { href: "/tools/hostel-budget", label: "Hostel Monthly Budget" },
          { href: "/tools/room-duty-roster", label: "Hostel Duty Roster Maker" },
        ]}
      />
    </div>
  );
}
