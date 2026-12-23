"use client";

import { useMemo, useState } from "react";
import { Package } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function EoqInventoryCalculatorPage() {
  const [annualDemand, setAnnualDemand] = useState("12000"); // units
  const [orderCost, setOrderCost] = useState("150"); // ₹ per order
  const [holdingCost, setHoldingCost] = useState("20"); // ₹ per unit/year
  const [leadDays, setLeadDays] = useState("5");
  const [dailyUsage, setDailyUsage] = useState("40");

  const result = useMemo(() => {
    const d = Math.max(0, parseFloat(annualDemand) || 0);
    const s = Math.max(0, parseFloat(orderCost) || 0);
    const h = Math.max(0.01, parseFloat(holdingCost) || 1);
    const lt = Math.max(0, parseFloat(leadDays) || 0);
    const du = Math.max(0, parseFloat(dailyUsage) || 0);

    const eoq = Math.sqrt((2 * d * s) / h);
    const ordersPerYear = eoq > 0 ? d / eoq : 0;
    const totalOrderCost = ordersPerYear * s;
    const totalHoldCost = (eoq / 2) * h;
    const totalInvCost = totalOrderCost + totalHoldCost;
    const rol = lt * du;

    return {
      eoq: Math.round(eoq).toLocaleString("en-IN"),
      ordersPerYear: ordersPerYear.toFixed(1),
      totalOrderCost: Math.round(totalOrderCost).toLocaleString("en-IN"),
      totalHoldCost: Math.round(totalHoldCost).toLocaleString("en-IN"),
      totalInvCost: Math.round(totalInvCost).toLocaleString("en-IN"),
      rol: Math.round(rol).toLocaleString("en-IN"),
    };
  }, [annualDemand, orderCost, holdingCost, leadDays, dailyUsage]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          EOQ &amp; Reorder Level Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Compute Economic Order Quantity (<span className="font-mono">√(2DS/H)</span>), Optimal Orders/Year, and Reorder Level (ROL).
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Package className="h-4 w-4 text-primary" />
              Inventory Inputs
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Annual Demand (D)</label>
                <Input type="number" min={0} value={annualDemand} onChange={(e) => setAnnualDemand(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Ordering Cost S (₹)</label>
                <Input type="number" min={0} value={orderCost} onChange={(e) => setOrderCost(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Holding Cost H (₹/unit/yr)</label>
                <Input type="number" min={0.01} value={holdingCost} onChange={(e) => setHoldingCost(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground">Lead Time (Days)</label>
                <Input type="number" min={0} value={leadDays} onChange={(e) => setLeadDays(e.target.value)} />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Daily Usage Rate (units/day)</label>
              <Input type="number" min={0} value={dailyUsage} onChange={(e) => setDailyUsage(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Optimal Order Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Economic Order Quantity (EOQ)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.eoq} units</div>
              <div className="text-xs text-muted-foreground">
                Orders/Year: {result.ordersPerYear} | Total Cost: ₹{result.totalInvCost}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Ordering Cost</div>
                <div className="font-bold text-foreground">₹{result.totalOrderCost}</div>
              </div>
              <div className="rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Holding Cost</div>
                <div className="font-bold text-foreground">₹{result.totalHoldCost}</div>
              </div>
              <div className="col-span-2 rounded-lg border border-border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Reorder Level (Lead Time × Daily Usage)</div>
                <div className="font-bold text-foreground">{result.rol} units</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="eoq-inventory-calculator"
        title="How to Calculate EOQ & Reorder Level"
        steps={[
          "Enter Annual Demand (D), Ordering Cost per order (S), and Annual Carrying Cost per unit (H).",
          "At EOQ, Annual Ordering Cost equals Annual Holding Cost, minimizing total inventory cost.",
        ]}
        faqs={[
          {
            question: "What is the Reorder Level (ROL) formula?",
            answer: "ROL = Maximum/Average Daily Usage × Lead Time in Days (+ Safety Stock if applicable).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/working-capital-calculator", label: "Working Capital & CCC Calculator" },
          { href: "/tools/breakeven-calculator", label: "Break-Even & ROAS Calculator" },
        ]}
      />
    </div>
  );
}
