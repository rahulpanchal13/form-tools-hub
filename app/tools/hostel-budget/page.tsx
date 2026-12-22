"use client";

import { useEffect, useMemo, useState } from "react";
import { Wallet, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Category = "Mess / Food" | "Hostel / Rent" | "Books / Xerox" | "Travel" | "Other";

interface Expense {
  id: string;
  title: string;
  amount: number;
  category: Category;
}

const DEFAULT_EXPENSES: Expense[] = [
  { id: "1", title: "Monthly Mess Tiffin", amount: 3200, category: "Mess / Food" },
  { id: "2", title: "Notes Xerox & Printout", amount: 240, category: "Books / Xerox" },
  { id: "3", title: "Bus / Auto Pass", amount: 450, category: "Travel" },
];

const STORAGE_KEY = "formseva_hostel_budget_v1";

export default function HostelBudgetPage() {
  const [allowance, setAllowance] = useState("8000");
  const [daysLeft, setDaysLeft] = useState("15");
  const [expenses, setExpenses] = useState<Expense[]>(DEFAULT_EXPENSES);
  const [newTitle, setNewTitle] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [newCategory, setNewCategory] = useState<Category>("Mess / Food");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          allowance?: string;
          daysLeft?: string;
          expenses?: Expense[];
        };
        if (parsed.allowance) setAllowance(parsed.allowance);
        if (parsed.daysLeft) setDaysLeft(parsed.daysLeft);
        if (Array.isArray(parsed.expenses)) setExpenses(parsed.expenses);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ allowance, daysLeft, expenses })
      );
    } catch {
      // ignore storage errors
    }
  }, [allowance, daysLeft, expenses]);

  const summary = useMemo(() => {
    const budget = Math.max(0, Number(allowance) || 0);
    const days = Math.max(1, Number(daysLeft) || 1);
    const totalSpent = expenses.reduce((acc, e) => acc + (Number(e.amount) || 0), 0);
    const remaining = budget - totalSpent;
    const dailyLimit = remaining > 0 ? remaining / days : 0;

    return {
      budget,
      totalSpent,
      remaining,
      dailyLimit,
    };
  }, [allowance, daysLeft, expenses]);

  function addExpense(e: React.FormEvent) {
    e.preventDefault();
    const amt = Number(newAmount);
    if (!newTitle.trim() || !amt || amt <= 0) return;
    setExpenses((prev) => [
      {
        id: String(Date.now()),
        title: newTitle.trim(),
        amount: amt,
        category: newCategory,
      },
      ...prev,
    ]);
    setNewTitle("");
    setNewAmount("");
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Hostel &amp; PG Monthly Student Budget Tracker
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Track your monthly allowance, mess bills, books, and travel expenses locally —
          and know how much you can safely spend per day.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wallet className="h-5 w-5 text-primary" />
              Monthly Budget Setup
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="budget-allowance">Monthly Allowance (₹)</Label>
                <Input
                  id="budget-allowance"
                  type="number"
                  min={0}
                  value={allowance}
                  onChange={(e) => setAllowance(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="budget-days">Days Left in Month</Label>
                <Input
                  id="budget-days"
                  type="number"
                  min={1}
                  max={31}
                  value={daysLeft}
                  onChange={(e) => setDaysLeft(e.target.value)}
                />
              </div>
            </div>

            <form onSubmit={addExpense} className="space-y-3 border-t border-border pt-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Add Expense
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  placeholder="Item (e.g. Canteen)"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                />
                <Input
                  type="number"
                  min={1}
                  placeholder="Amount (₹)"
                  value={newAmount}
                  onChange={(e) => setNewAmount(e.target.value)}
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    "Mess / Food",
                    "Hostel / Rent",
                    "Books / Xerox",
                    "Travel",
                    "Other",
                  ] as Category[]
                ).map((cat) => (
                  <Button
                    key={cat}
                    type="button"
                    size="sm"
                    variant={newCategory === cat ? "secondary" : "outline"}
                    onClick={() => setNewCategory(cat)}
                  >
                    {cat}
                  </Button>
                ))}
              </div>
              <Button
                type="submit"
                size="sm"
                disabled={!newTitle.trim() || !(Number(newAmount) > 0)}
              >
                <Plus className="h-3.5 w-3.5" />
                Add Expense
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Balance Summary</CardTitle>
              <Badge variant={summary.remaining >= 0 ? "default" : "destructive"}>
                {summary.remaining >= 0 ? "Within Budget" : "Over Budget"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border border-border bg-muted/40 p-4 text-center">
              <div className="text-xs font-medium text-muted-foreground">
                Remaining Balance
              </div>
              <div className="mt-1 text-4xl font-extrabold tracking-tight text-foreground">
                ₹{Math.round(summary.remaining).toLocaleString("en-IN")}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                Safe Daily Spend: ₹{Math.round(summary.dailyLimit).toLocaleString("en-IN")} /
                day
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border p-3">
                <div className="text-xs text-muted-foreground">Total Budget</div>
                <div className="mt-0.5 font-bold text-foreground">
                  ₹{Math.round(summary.budget).toLocaleString("en-IN")}
                </div>
              </div>
              <div className="rounded-lg border border-border p-3">
                <div className="text-xs text-muted-foreground">Total Spent</div>
                <div className="mt-0.5 font-bold text-foreground">
                  ₹{Math.round(summary.totalSpent).toLocaleString("en-IN")}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Recent Expenses ({expenses.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {expenses.length === 0 ? (
            <p className="text-sm text-muted-foreground">No expenses added yet.</p>
          ) : (
            expenses.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm"
              >
                <div>
                  <span className="font-semibold text-foreground">{item.title}</span>
                  <span className="ml-2 rounded bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
                    {item.category}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-foreground">
                    ₹{item.amount.toLocaleString("en-IN")}
                  </span>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="h-7 w-7 text-muted-foreground hover:text-destructive"
                    onClick={() =>
                      setExpenses((prev) => prev.filter((e) => e.id !== item.id))
                    }
                    aria-label="Delete expense"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="hostel-budget"
        title="How to Manage Your Hostel / PG Monthly Student Budget"
        steps={[
          "Enter your Monthly Allowance (pocket money) and Days Left in the month.",
          "Log your Mess, PG Rent, Books/Xerox, and Travel expenses as you spend.",
          "Check your Remaining Balance and Safe Daily Spend limit instantly.",
        ]}
        faqs={[
          {
            question: "Is my expense data stored on any server?",
            answer:
              "No, all expenses and budget numbers are saved locally inside your own browser's localStorage.",
          },
          {
            question: "How is Safe Daily Spend calculated?",
            answer:
              "It divides your Remaining Balance by the Days Left in the month so you never run out of money before month-end.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/education-loan-emi", label: "Education Loan EMI" },
          { href: "/tools/rent-receipt", label: "Rent Receipt PDF" },
          { href: "/tools/timetable-maker", label: "Timetable Maker" },
        ]}
      />
    </div>
  );
}
