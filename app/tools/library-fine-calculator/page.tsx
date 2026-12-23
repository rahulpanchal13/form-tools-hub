"use client";

import { useEffect, useState } from "react";
import { BookMarked, Plus, Trash2 } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface LibraryBook {
  id: string;
  title: string;
  dueDate: string;
  finePerDay: number;
}

const STORAGE_KEY = "formseva_library_books_v1";

const DEFAULT_BOOKS: LibraryBook[] = [
  { id: "b1", title: "Operating System Concepts (Silberschatz)", dueDate: "2027-01-05", finePerDay: 2 },
  { id: "b2", title: "Engineering Mathematics Vol. II", dueDate: "2026-12-28", finePerDay: 5 },
];

function getStatus(dueDate: string, finePerDay: number) {
  const due = new Date(`${dueDate}T23:59:59`).getTime();
  const now = Date.now();
  if (Number.isNaN(due)) return { label: "Invalid date", fine: 0, overdue: false };
  const diffDays = Math.ceil((due - now) / (1000 * 60 * 60 * 24));
  if (diffDays >= 0) {
    return { label: `${diffDays} day(s) left`, fine: 0, overdue: false };
  }
  const lateDays = Math.abs(diffDays);
  return { label: `Overdue by ${lateDays} day(s)`, fine: lateDays * finePerDay, overdue: true };
}

export default function LibraryFineCalculatorPage() {
  const [books, setBooks] = useState<LibraryBook[]>(DEFAULT_BOOKS);
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("2027-01-15");
  const [finePerDay, setFinePerDay] = useState("2");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setBooks(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const persist = (next: LibraryBook[]) => {
    setBooks(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const addBook = () => {
    if (!title.trim() || !dueDate) return;
    persist([
      ...books,
      {
        id: `b-${Date.now()}`,
        title: title.trim(),
        dueDate,
        finePerDay: Math.max(0, parseFloat(finePerDay) || 0),
      },
    ]);
    setTitle("");
  };

  const removeBook = (id: string) => {
    persist(books.filter((b) => b.id !== id));
  };

  const totalFine = books.reduce((sum, b) => sum + getStatus(b.dueDate, b.finePerDay).fine, 0);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            College Library Book Due-Date &amp; Fine Tracker
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Keep track of issued library books, exact return dates, and estimated overdue fines (₹/day) locally in your browser.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-primary/10 px-4 py-2 text-right">
          <div className="text-[11px] text-muted-foreground">Total Estimated Fine</div>
          <div className="text-xl font-extrabold text-primary">₹{totalFine.toFixed(0)}</div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <BookMarked className="h-4 w-4 text-primary" />
            Add Issued Book
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-4">
            <Input
              placeholder="Book Title (e.g. Data Structures)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="sm:col-span-2"
            />
            <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
            <div className="flex gap-2">
              <Input
                type="number"
                min={0}
                placeholder="₹/day"
                value={finePerDay}
                onChange={(e) => setFinePerDay(e.target.value)}
              />
              <Button type="button" onClick={addBook} className="shrink-0">
                <Plus className="mr-1 h-4 w-4" />
                Add
              </Button>
            </div>
          </div>

          <div className="space-y-2.5 pt-2">
            {books.map((b) => {
              const st = getStatus(b.dueDate, b.finePerDay);
              return (
                <div
                  key={b.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-muted/20 px-4 py-3"
                >
                  <div>
                    <div className="font-semibold text-foreground">{b.title}</div>
                    <div className="text-xs text-muted-foreground">
                      Due Date: {b.dueDate} • Fine Rate: ₹{b.finePerDay}/day
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        st.overdue
                          ? "bg-destructive/15 text-destructive"
                          : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                      }`}
                    >
                      {st.label} {st.fine > 0 ? `(₹${st.fine})` : ""}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeBook(b.id)}
                      aria-label={`Remove ${b.title}`}
                    >
                      <Trash2 className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="library-fine-calculator"
        title="How to Track Library Due Dates & Fines"
        steps={[
          "Enter the Book Title, Return Due Date, and your college library's daily late fine (e.g. ₹2 or ₹5/day).",
          "Click Add to save the book in your browser.",
          "Check days remaining or overdue fine anytime without any login.",
        ]}
        faqs={[
          {
            question: "Are my issued books saved if I refresh the page?",
            answer: "Yes, everything is stored locally in your browser's localStorage.",
          },
          {
            question: "Can I also calculate date differences?",
            answer: "Yes, use our Date Difference Calculator for exact day counts.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/date-difference", label: "Date Difference Calculator" },
          { href: "/tools/reading-time-calculator", label: "Book Reading Time Estimator" },
          { href: "/tools/exam-countdown", label: "Exam Countdown & Syllabus" },
        ]}
      />
    </div>
  );
}
