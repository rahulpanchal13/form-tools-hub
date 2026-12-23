"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Wrench } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface EquipmentItem {
  id: string;
  item: string;
  labName: string;
  issueDate: string;
  returned: boolean;
}

const STORAGE_KEY = "formseva_lab_equipment_v1";

const DEFAULT_ITEMS: EquipmentItem[] = [
  { id: "eq1", item: "Arduino Uno + USB Cable (x1)", labName: "Embedded Systems Lab", issueDate: "2026-12-20", returned: false },
  { id: "eq2", item: "Digital Multimeter (x1)", labName: "Basic Electronics Lab", issueDate: "2026-12-18", returned: true },
];

export default function LabEquipmentLogPage() {
  const [items, setItems] = useState<EquipmentItem[]>(DEFAULT_ITEMS);
  const [item, setItem] = useState("");
  const [labName, setLabName] = useState("");
  const [issueDate, setIssueDate] = useState("2026-12-23");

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

  const persist = (next: EquipmentItem[]) => {
    setItems(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const addItem = () => {
    if (!item.trim()) return;
    persist([
      ...items,
      {
        id: `eq-${Date.now()}`,
        item: item.trim(),
        labName: labName.trim() || "College Lab",
        issueDate,
        returned: false,
      },
    ]);
    setItem("");
    setLabName("");
  };

  const toggleReturn = (id: string) => {
    persist(items.map((it) => (it.id === id ? { ...it, returned: !it.returned } : it)));
  };

  const removeItem = (id: string) => {
    persist(items.filter((it) => it.id !== id));
  };

  const pendingCount = items.filter((it) => !it.returned).length;

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Lab Equipment &amp; Component Issue Tracker
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Track lab kits, sensors, multimeters, or glassware issued in your name so you clear lab no-dues smoothly at semester end.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-primary/10 px-4 py-2 text-right">
          <div className="text-[11px] text-muted-foreground">Pending Return</div>
          <div className="text-xl font-extrabold text-primary">{pendingCount} item(s)</div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Wrench className="h-4 w-4 text-primary" />
            Log Issued Equipment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-4">
            <Input
              placeholder="Component / Kit (e.g. ESP32, Burette)"
              value={item}
              onChange={(e) => setItem(e.target.value)}
              className="sm:col-span-2"
            />
            <Input
              placeholder="Lab Name"
              value={labName}
              onChange={(e) => setLabName(e.target.value)}
            />
            <div className="flex gap-2">
              <Input type="date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} />
              <Button type="button" onClick={addItem} className="shrink-0">
                <Plus className="mr-1 h-4 w-4" />
                Add
              </Button>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            {items.map((it) => (
              <div
                key={it.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-muted/20 px-4 py-3"
              >
                <div>
                  <div className={`font-semibold ${it.returned ? "line-through text-muted-foreground" : "text-foreground"}`}>
                    {it.item}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {it.labName} • Issued: {it.issueDate}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant={it.returned ? "outline" : "default"}
                    onClick={() => toggleReturn(it.id)}
                  >
                    {it.returned ? "Returned" : "Mark Returned"}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeItem(it.id)}
                    aria-label={`Remove ${it.item}`}
                  >
                    <Trash2 className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="lab-equipment-log"
        title="How to Track Issued Lab Components"
        steps={[
          "Enter the Component or Kit name, Lab Name, and Issue Date.",
          "Click Add to save it locally in your browser.",
          "Click Mark Returned once you hand it back to the lab assistant.",
        ]}
        faqs={[
          {
            question: "Why keep a personal lab issue log?",
            answer:
              "Before end-semester practical exams, colleges require a Lab No-Dues clearance; tracking items avoids lost-component fines.",
          },
          {
            question: "Is my data stored privately?",
            answer: "Yes, all records stay in your browser's localStorage.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/library-fine-calculator", label: "Library Book & Fine Tracker" },
          { href: "/tools/group-project-tracker", label: "Group Project Tracker" },
          { href: "/tools/lab-report-maker", label: "Lab Practical Report PDF" },
        ]}
      />
    </div>
  );
}
