"use client";

import { useMemo, useState } from "react";
import { Atom } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface ElementInfo {
  z: number;
  sym: string;
  name: string;
  mass: string;
  category: string;
}

const ELEMENTS: ElementInfo[] = [
  { z: 1, sym: "H", name: "Hydrogen", mass: "1.008", category: "Nonmetal" },
  { z: 2, sym: "He", name: "Helium", mass: "4.0026", category: "Noble Gas" },
  { z: 3, sym: "Li", name: "Lithium", mass: "6.94", category: "Alkali Metal" },
  { z: 4, sym: "Be", name: "Beryllium", mass: "9.0122", category: "Alkaline Earth" },
  { z: 5, sym: "B", name: "Boron", mass: "10.81", category: "Metalloid" },
  { z: 6, sym: "C", name: "Carbon", mass: "12.011", category: "Nonmetal" },
  { z: 7, sym: "N", name: "Nitrogen", mass: "14.007", category: "Nonmetal" },
  { z: 8, sym: "O", name: "Oxygen", mass: "15.999", category: "Nonmetal" },
  { z: 9, sym: "F", name: "Fluorine", mass: "18.998", category: "Halogen" },
  { z: 10, sym: "Ne", name: "Neon", mass: "20.180", category: "Noble Gas" },
  { z: 11, sym: "Na", name: "Sodium", mass: "22.990", category: "Alkali Metal" },
  { z: 12, sym: "Mg", name: "Magnesium", mass: "24.305", category: "Alkaline Earth" },
  { z: 13, sym: "Al", name: "Aluminium", mass: "26.982", category: "Post-Transition" },
  { z: 14, sym: "Si", name: "Silicon", mass: "28.085", category: "Metalloid" },
  { z: 15, sym: "P", name: "Phosphorus", mass: "30.974", category: "Nonmetal" },
  { z: 16, sym: "S", name: "Sulfur", mass: "32.06", category: "Nonmetal" },
  { z: 17, sym: "Cl", name: "Chlorine", mass: "35.45", category: "Halogen" },
  { z: 18, sym: "Ar", name: "Argon", mass: "39.948", category: "Noble Gas" },
  { z: 19, sym: "K", name: "Potassium", mass: "39.098", category: "Alkali Metal" },
  { z: 20, sym: "Ca", name: "Calcium", mass: "40.078", category: "Alkaline Earth" },
  { z: 21, sym: "Sc", name: "Scandium", mass: "44.956", category: "Transition Metal" },
  { z: 22, sym: "Ti", name: "Titanium", mass: "47.867", category: "Transition Metal" },
  { z: 23, sym: "V", name: "Vanadium", mass: "50.942", category: "Transition Metal" },
  { z: 24, sym: "Cr", name: "Chromium", mass: "51.996", category: "Transition Metal" },
  { z: 25, sym: "Mn", name: "Manganese", mass: "54.938", category: "Transition Metal" },
  { z: 26, sym: "Fe", name: "Iron", mass: "55.845", category: "Transition Metal" },
  { z: 27, sym: "Co", name: "Cobalt", mass: "58.933", category: "Transition Metal" },
  { z: 28, sym: "Ni", name: "Nickel", mass: "58.693", category: "Transition Metal" },
  { z: 29, sym: "Cu", name: "Copper", mass: "63.546", category: "Transition Metal" },
  { z: 30, sym: "Zn", name: "Zinc", mass: "65.38", category: "Transition Metal" },
  { z: 31, sym: "Ga", name: "Gallium", mass: "69.723", category: "Post-Transition" },
  { z: 32, sym: "Ge", name: "Germanium", mass: "72.630", category: "Metalloid" },
  { z: 33, sym: "As", name: "Arsenic", mass: "74.922", category: "Metalloid" },
  { z: 34, sym: "Se", name: "Selenium", mass: "78.971", category: "Nonmetal" },
  { z: 35, sym: "Br", name: "Bromine", mass: "79.904", category: "Halogen" },
  { z: 36, sym: "Kr", name: "Krypton", mass: "83.798", category: "Noble Gas" },
];

export default function PeriodicLookupPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ELEMENTS;
    return ELEMENTS.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.sym.toLowerCase() === q ||
        String(e.z) === q ||
        e.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Periodic Table Element Lookup (1–36)
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Quickly search Hydrogen (1) to Krypton (36) by Name, Symbol, Atomic
          Number, or Category for Chemistry numericals and JEE/NEET revision.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Atom className="h-4 w-4 text-primary" />
            Search Element
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="Search e.g. Carbon, Fe, 17, Halogen..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="max-w-sm"
          />

          <div className="grid gap-2.5 sm:grid-cols-3 md:grid-cols-4">
            {filtered.map((el) => (
              <div
                key={el.z}
                className="rounded-xl border border-border bg-muted/30 p-3"
              >
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="font-mono font-bold">#{el.z}</span>
                  <span>{el.mass} u</span>
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-primary">
                    {el.sym}
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    {el.name}
                  </span>
                </div>
                <div className="mt-1 text-[11px] text-muted-foreground">
                  {el.category}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="periodic-lookup"
        title="How to Use the Periodic Table Lookup"
        steps={[
          "Type an Element Name (e.g. Copper), Symbol (Cu), Atomic Number (29), or Group (Halogen).",
          "Instantly read Atomic Mass (u) for Molarity and Stoichiometry numericals.",
          "Works 100% offline once loaded.",
        ]}
        faqs={[
          {
            question: "Which elements are included?",
            answer:
              "Elements 1 (Hydrogen) through 36 (Krypton), which cover 95% of Class 11–12, JEE, and NEET Chemistry problems.",
          },
          {
            question: "Are standard IUPAC atomic masses used?",
            answer: "Yes, standard IUPAC relative atomic masses are shown.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/chemistry-calculator", label: "Chemistry Molarity & pH" },
          { href: "/tools/scientific-notation", label: "Scientific Notation" },
          { href: "/tools/formula-cheatsheet", label: "Formula Cheat Sheet" },
        ]}
      />
    </div>
  );
}
