"use client";

import { useMemo, useState } from "react";
import { Receipt } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function CostSheetBuilderPage() {
  const [directMat, setDirectMat] = useState("150000");
  const [directLab, setDirectLab] = useState("80000");
  const [factoryOh, setFactoryOh] = useState("45000");
  const [adminOh, setAdminOh] = useState("25000");
  const [sellingOh, setSellingOh] = useState("20000");
  const [profitPct, setProfitPct] = useState("20");

  const sheet = useMemo(() => {
    const dm = Math.max(0, parseFloat(directMat) || 0);
    const dl = Math.max(0, parseFloat(directLab) || 0);
    const foh = Math.max(0, parseFloat(factoryOh) || 0);
    const aoh = Math.max(0, parseFloat(adminOh) || 0);
    const soh = Math.max(0, parseFloat(sellingOh) || 0);
    const pPct = Math.max(0, parseFloat(profitPct) || 0);

    const primeCost = dm + dl;
    const worksCost = primeCost + foh;
    const costOfProd = worksCost + aoh;
    const totalCost = costOfProd + soh;
    const profit = (totalCost * pPct) / 100;
    const sales = totalCost + profit;

    return {
      primeCost: Math.round(primeCost).toLocaleString("en-IN"),
      worksCost: Math.round(worksCost).toLocaleString("en-IN"),
      costOfProd: Math.round(costOfProd).toLocaleString("en-IN"),
      totalCost: Math.round(totalCost).toLocaleString("en-IN"),
      profit: Math.round(profit).toLocaleString("en-IN"),
      sales: Math.round(sales).toLocaleString("en-IN"),
    };
  }, [directMat, directLab, factoryOh, adminOh, sellingOh, profitPct]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Cost Sheet &amp; COGS Builder
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Build a Cost Accounting statement from Prime Cost through Works Cost, Cost of Production, and Sales.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Receipt className="h-4 w-4 text-primary" />
              Cost Inputs (₹)
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Direct Materials</label>
              <Input type="number" min={0} value={directMat} onChange={(e) => setDirectMat(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Direct Labor</label>
              <Input type="number" min={0} value={directLab} onChange={(e) => setDirectLab(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Factory Overheads</label>
              <Input type="number" min={0} value={factoryOh} onChange={(e) => setFactoryOh(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Office / Admin Overheads</label>
              <Input type="number" min={0} value={adminOh} onChange={(e) => setAdminOh(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Selling &amp; Dist. Overheads</label>
              <Input type="number" min={0} value={sellingOh} onChange={(e) => setSellingOh(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Profit % on Cost</label>
              <Input type="number" min={0} value={profitPct} onChange={(e) => setProfitPct(e.target.value)} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Statement of Cost</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between rounded-lg bg-muted/30 px-3 py-2">
              <span className="text-muted-foreground">Prime Cost</span>
              <span className="font-bold">₹{sheet.primeCost}</span>
            </div>
            <div className="flex justify-between rounded-lg bg-muted/30 px-3 py-2">
              <span className="text-muted-foreground">Factory / Works Cost</span>
              <span className="font-bold">₹{sheet.worksCost}</span>
            </div>
            <div className="flex justify-between rounded-lg bg-muted/30 px-3 py-2">
              <span className="text-muted-foreground">Cost of Production</span>
              <span className="font-bold">₹{sheet.costOfProd}</span>
            </div>
            <div className="flex justify-between rounded-lg bg-muted/30 px-3 py-2">
              <span className="text-muted-foreground">Total Cost (Cost of Sales)</span>
              <span className="font-bold">₹{sheet.totalCost}</span>
            </div>
            <div className="flex justify-between rounded-xl border border-border bg-primary/10 px-3 py-3 text-base">
              <span className="font-semibold text-primary">Selling Price (+₹{sheet.profit})</span>
              <span className="font-extrabold text-primary">₹{sheet.sales}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="cost-sheet-builder"
        title="How a Standard Cost Sheet Is Structured"
        steps={[
          "Direct Materials + Direct Labor = Prime Cost; adding Factory Overheads gives Works Cost.",
          "Adding Office/Admin and Selling Overheads yields Total Cost before adding profit.",
        ]}
        faqs={[
          {
            question: "What is Prime Cost?",
            answer: "The sum of Direct Materials, Direct Labor, and Direct Expenses.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/eoq-inventory-calculator", label: "EOQ & Reorder Level Calc" },
          { href: "/tools/breakeven-calculator", label: "Break-Even & ROAS Calculator" },
        ]}
      />
    </div>
  );
}
