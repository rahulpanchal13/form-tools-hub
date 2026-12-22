"use client";

import { useMemo, useState } from "react";
import { Zap } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ElectricityBillPage() {
  const [prevReading, setPrevReading] = useState("1240");
  const [currReading, setCurrReading] = useState("1420");
  const [ratePerUnit, setRatePerUnit] = useState("7.5");
  const [fixedCharge, setFixedCharge] = useState("100");
  const [roommates, setRoommates] = useState("3");

  const stats = useMemo(() => {
    const prev = Math.max(0, Number(prevReading) || 0);
    const curr = Math.max(prev, Number(currReading) || prev);
    const units = curr - prev;
    const rate = Math.max(0, Number(ratePerUnit) || 0);
    const fixed = Math.max(0, Number(fixedCharge) || 0);
    const people = Math.max(1, Math.floor(Number(roommates) || 1));

    const energyCharge = units * rate;
    const totalBill = energyCharge + fixed;
    const perPerson = totalBill / people;

    return { units, energyCharge, totalBill, perPerson, people };
  }, [prevReading, currReading, ratePerUnit, fixedCharge, roommates]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Hostel &amp; PG Electricity Bill Split Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Enter your sub-meter readings (Previous &amp; Current kWh), rate per
          unit, and roommates to split the light bill fairly.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Zap className="h-4 w-4 text-primary" />
            Meter Readings &amp; Tariff
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <div className="space-y-1">
              <Label>Prev Reading (kWh)</Label>
              <Input
                type="number"
                min={0}
                value={prevReading}
                onChange={(e) => setPrevReading(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label>Curr Reading (kWh)</Label>
              <Input
                type="number"
                min={0}
                value={currReading}
                onChange={(e) => setCurrReading(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label>Rate / Unit (₹)</Label>
              <Input
                type="number"
                step="0.1"
                min={0}
                value={ratePerUnit}
                onChange={(e) => setRatePerUnit(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label>Fixed Charge (₹)</Label>
              <Input
                type="number"
                min={0}
                value={fixedCharge}
                onChange={(e) => setFixedCharge(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label>Roommates</Label>
              <Input
                type="number"
                min={1}
                value={roommates}
                onChange={(e) => setRoommates(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-3 rounded-xl border border-border bg-muted/40 p-4 text-center sm:grid-cols-3">
            <div>
              <div className="text-xs text-muted-foreground">Units Consumed</div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                {stats.units} kWh
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Total Bill</div>
              <div className="mt-1 text-2xl font-bold text-foreground">
                ₹{stats.totalBill.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">
                Share / Roommate ({stats.people})
              </div>
              <div className="mt-1 text-3xl font-extrabold text-primary">
                ₹{stats.perPerson.toFixed(2)}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="electricity-bill-calculator"
        title="How to Split Hostel / PG Electricity Bills"
        steps={[
          "Enter last month's Previous Reading and this month's Current Reading from your room sub-meter.",
          "Enter your per-unit electricity rate (₹) and any fixed meter charge.",
          "Enter the number of roommates to get the exact per-person share.",
        ]}
        faqs={[
          {
            question: "What is 1 unit of electricity?",
            answer: "1 unit equals 1 kilowatt-hour (kWh) of energy consumption.",
          },
          {
            question: "Can I also split other hostel bills?",
            answer:
              "Yes, use our Hostel & Group Expense Splitter for mess, Wi-Fi, and groceries.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/expense-splitter", label: "Group Expense Splitter" },
          { href: "/tools/hostel-budget", label: "Hostel Budget Tracker" },
          { href: "/tools/rent-receipt", label: "Rent Receipt PDF" },
        ]}
      />
    </div>
  );
}
