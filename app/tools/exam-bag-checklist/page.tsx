"use client";

import { useEffect, useState } from "react";
import { Backpack, Plus, RotateCcw, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface CheckItem {
  id: string;
  label: string;
  category: "Exam Day" | "Hostel Packing";
  done: boolean;
}

const STORAGE_KEY = "formseva_exam_bag_checklist_v1";

const DEFAULT_ITEMS: CheckItem[] = [
  { id: "c1", label: "Printed Admit Card / Hall Ticket (2 copies)", category: "Exam Day", done: false },
  { id: "c2", label: "Original Photo ID (Aadhaar / PAN / College ID)", category: "Exam Day", done: false },
  { id: "c3", label: "2 Passport-size Photos (matching form)", category: "Exam Day", done: false },
  { id: "c4", label: "Transparent Pouch, 2 Black/Blue Ball Pens, Pencil", category: "Exam Day", done: false },
  { id: "c5", label: "Transparent Water Bottle & Simple Analog Watch", category: "Exam Day", done: false },
  { id: "h1", label: "Bedsheet, Pillow Cover & Towel", category: "Hostel Packing", done: false },
  { id: "h2", label: "Padlock with 2 Keys & Extension Cord", category: "Hostel Packing", done: false },
  { id: "h3", label: "Basic First-Aid, Thermometer & Prescription Meds", category: "Hostel Packing", done: false },
  { id: "h4", label: "Laptop Charger, Headphones & LAN/USB Cable", category: "Hostel Packing", done: false },
];

export default function ExamBagChecklistPage() {
  const [tab, setTab] = useState<"Exam Day" | "Hostel Packing">("Exam Day");
  const [items, setItems] = useState<CheckItem[]>(DEFAULT_ITEMS);
  const [newLabel, setNewLabel] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setItems(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const persist = (next: CheckItem[]) => {
    setItems(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const toggleItem = (id: string) => {
    persist(items.map((it) => (it.id === id ? { ...it, done: !it.done } : it)));
  };

  const addItem = () => {
    if (!newLabel.trim()) return;
    persist([
      ...items,
      { id: `i-${Date.now()}`, label: newLabel.trim(), category: tab, done: false },
    ]);
    setNewLabel("");
  };

  const removeItem = (id: string) => {
    persist(items.filter((it) => it.id !== id));
  };

  const uncheckAll = () => {
    persist(items.map((it) => (it.category === tab ? { ...it, done: false } : it)));
  };

  const visible = items.filter((it) => it.category === tab);
  const doneCount = visible.filter((it) => it.done).length;

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Exam Day &amp; Hostel Shifting Checklist
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Double-check every essential item before leaving for your exam center or college hostel. Saved offline in your browser.
          </p>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={uncheckAll}>
          <RotateCcw className="mr-1 h-4 w-4" />
          Reset {tab}
        </Button>
      </div>

      <div className="flex gap-2">
        <Button type="button" variant={tab === "Exam Day" ? "default" : "outline"} onClick={() => setTab("Exam Day")}>
          Exam Day Bag
        </Button>
        <Button type="button" variant={tab === "Hostel Packing" ? "default" : "outline"} onClick={() => setTab("Hostel Packing")}>
          Hostel Shifting Bag
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-base">
            <span className="flex items-center gap-2">
              <Backpack className="h-4 w-4 text-primary" />
              {tab} Items
            </span>
            <span className="text-sm font-bold text-primary">
              {doneCount} / {visible.length} Packed
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder={`Add custom ${tab} item...`}
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              className="max-w-md"
            />
            <Button type="button" onClick={addItem}>
              <Plus className="mr-1 h-4 w-4" />
              Add
            </Button>
          </div>

          <div className="space-y-2">
            {visible.map((it) => (
              <div
                key={it.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/20 px-4 py-2.5"
              >
                <label className="flex flex-1 cursor-pointer items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={it.done}
                    onChange={() => toggleItem(it.id)}
                    className="h-4 w-4 accent-primary"
                  />
                  <span className={it.done ? "line-through text-muted-foreground" : "font-medium text-foreground"}>
                    {it.label}
                  </span>
                </label>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeItem(it.id)}
                  aria-label={`Remove ${it.label}`}
                >
                  <Trash2 className="h-4 w-4 text-muted-foreground" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="exam-bag-checklist"
        title="How to Use the Exam Day & Hostel Checklist"
        steps={[
          "Switch between Exam Day Bag and Hostel Shifting Bag tabs.",
          "Add any exam-specific requirement (like Scientific Calculator for engineering exams).",
          "Tick off each item the night before your exam or travel.",
        ]}
        faqs={[
          {
            question: "Are smartwatches allowed inside competitive exam halls?",
            answer:
              "No, NTA, UPSC, GPSC, and SSC strictly prohibit smartwatches and electronic gadgets—carry only a simple analog watch if permitted.",
          },
          {
            question: "Do you also have a Document Verification checklist?",
            answer: "Yes, use our Document Verification (DV) Checklist tool.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/dv-checklist", label: "DV Document Checklist" },
          { href: "/tools/exam-pacing-calculator", label: "Exam Hall Pacing Planner" },
          { href: "/tools/room-duty-roster", label: "Hostel Duty Roster Maker" },
        ]}
      />
    </div>
  );
}
