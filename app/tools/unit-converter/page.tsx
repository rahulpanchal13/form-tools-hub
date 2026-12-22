"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight, Ruler } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Category = "Length" | "Mass" | "Temperature" | "Data" | "Area" | "Speed";

const UNIT_FACTORS: Record<
  Exclude<Category, "Temperature">,
  Record<string, { label: string; factor: number }>
> = {
  Length: {
    m: { label: "Meter (m)", factor: 1 },
    km: { label: "Kilometer (km)", factor: 1000 },
    cm: { label: "Centimeter (cm)", factor: 0.01 },
    mm: { label: "Millimeter (mm)", factor: 0.001 },
    inch: { label: "Inch (in)", factor: 0.0254 },
    ft: { label: "Foot (ft)", factor: 0.3048 },
    mile: { label: "Mile (mi)", factor: 1609.344 },
  },
  Mass: {
    kg: { label: "Kilogram (kg)", factor: 1 },
    g: { label: "Gram (g)", factor: 0.001 },
    mg: { label: "Milligram (mg)", factor: 0.000001 },
    lb: { label: "Pound (lb)", factor: 0.45359237 },
    oz: { label: "Ounce (oz)", factor: 0.0283495 },
  },
  Data: {
    B: { label: "Byte (B)", factor: 1 },
    KB: { label: "Kilobyte (KB)", factor: 1024 },
    MB: { label: "Megabyte (MB)", factor: 1024 * 1024 },
    GB: { label: "Gigabyte (GB)", factor: 1024 * 1024 * 1024 },
    TB: { label: "Terabyte (TB)", factor: 1024 * 1024 * 1024 * 1024 },
  },
  Area: {
    sqm: { label: "Square Meter (m²)", factor: 1 },
    sqft: { label: "Square Foot (ft²)", factor: 0.092903 },
    sqkm: { label: "Square Km (km²)", factor: 1000000 },
    acre: { label: "Acre", factor: 4046.86 },
    hectare: { label: "Hectare", factor: 10000 },
  },
  Speed: {
    ms: { label: "m/s", factor: 1 },
    kmh: { label: "km/h", factor: 1 / 3.6 },
    mph: { label: "mph", factor: 0.44704 },
  },
};

const TEMP_UNITS: Record<string, string> = {
  C: "Celsius (°C)",
  F: "Fahrenheit (°F)",
  K: "Kelvin (K)",
};

function convertTemp(val: number, from: string, to: string): number {
  let c = val;
  if (from === "F") c = ((val - 32) * 5) / 9;
  else if (from === "K") c = val - 273.15;

  if (to === "F") return (c * 9) / 5 + 32;
  if (to === "K") return c + 273.15;
  return c;
}

export default function UnitConverterPage() {
  const [category, setCategory] = useState<Category>("Length");
  const [value, setValue] = useState("10");
  const [fromUnit, setFromUnit] = useState("km");
  const [toUnit, setToUnit] = useState("m");

  const unitsList = useMemo(() => {
    if (category === "Temperature") {
      return Object.entries(TEMP_UNITS).map(([id, label]) => ({ id, label }));
    }
    return Object.entries(UNIT_FACTORS[category]).map(([id, obj]) => ({
      id,
      label: obj.label,
    }));
  }, [category]);

  function selectCategory(next: Category) {
    setCategory(next);
    if (next === "Temperature") {
      setFromUnit("C");
      setToUnit("F");
    } else {
      const keys = Object.keys(UNIT_FACTORS[next]);
      setFromUnit(keys[0]);
      setToUnit(keys[1] || keys[0]);
    }
  }

  const converted = useMemo(() => {
    const num = Number(value);
    if (Number.isNaN(num)) return 0;
    if (category === "Temperature") {
      return convertTemp(num, fromUnit, toUnit);
    }
    const map = UNIT_FACTORS[category];
    const fromF = map[fromUnit]?.factor ?? 1;
    const toF = map[toUnit]?.factor ?? 1;
    return (num * fromF) / toF;
  }, [category, value, fromUnit, toUnit]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Science &amp; Engineering Unit Converter
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Fast, ad-free unit converter for Length, Mass, Temperature, Data Storage
          (KB/MB/GB), Area, and Speed.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(["Length", "Mass", "Temperature", "Data", "Area", "Speed"] as Category[]).map(
          (cat) => (
            <Button
              key={cat}
              type="button"
              size="sm"
              variant={category === cat ? "default" : "outline"}
              onClick={() => selectCategory(cat)}
            >
              {cat}
            </Button>
          )
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Ruler className="h-5 w-5 text-primary" />
            {category} Converter
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid items-end gap-4 sm:grid-cols-11">
            <div className="space-y-1.5 sm:col-span-5">
              <Label htmlFor="uc-val">From Value</Label>
              <Input
                id="uc-val"
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />
              <select
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground"
              >
                {unitsList.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-center sm:col-span-1">
              <Button
                type="button"
                size="icon"
                variant="outline"
                onClick={() => {
                  setFromUnit(toUnit);
                  setToUnit(fromUnit);
                }}
                aria-label="Swap units"
              >
                <ArrowLeftRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-1.5 sm:col-span-5">
              <Label>Converted Result</Label>
              <div className="flex h-9 items-center rounded-md border border-border bg-muted/40 px-3 text-sm font-bold text-foreground">
                {Number.isInteger(converted)
                  ? converted.toLocaleString()
                  : Number(converted.toPrecision(7)).toString()}
              </div>
              <select
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground"
              >
                {unitsList.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="unit-converter"
        title="How to Use the Science & Engineering Unit Converter"
        steps={[
          "Select a measurement category (Length, Mass, Temperature, Data, Area, or Speed).",
          "Enter your value and choose the From and To units.",
          "View the instant converted value or tap Swap to reverse units.",
        ]}
        faqs={[
          {
            question: "Does Data converter use 1024 binary units?",
            answer:
              "Yes, 1 KB = 1024 Bytes, 1 MB = 1024 KB, and 1 GB = 1024 MB.",
          },
          {
            question: "Can I convert Celsius to Kelvin for Physics problems?",
            answer:
              "Yes, select the Temperature tab to convert accurately between °C, °F, and Kelvin.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/percentage-cgpa", label: "Percentage & CGPA Calc" },
          { href: "/tools/kb-compressor", label: "Exact KB Compressor" },
          { href: "/tools/sgpa-calculator", label: "SGPA to CGPA Calc" },
        ]}
      />
    </div>
  );
}
