"use client";

import { useMemo, useState } from "react";
import { Lightbulb } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LedZenerCalculatorPage() {
  const [vSupply, setVSupply] = useState("5");
  const [vForward, setVForward] = useState("2.0"); // Red LED
  const [iMa, setIMa] = useState("15");

  const result = useMemo(() => {
    const vs = Math.max(0, parseFloat(vSupply) || 0);
    const vf = Math.max(0, parseFloat(vForward) || 0);
    const iA = Math.max(1e-6, (parseFloat(iMa) || 15) / 1000);

    const vDrop = Math.max(0, vs - vf);
    const rOhm = vDrop / iA;
    const pMw = vDrop * iA * 1000;

    return {
      rOhm: rOhm.toFixed(1),
      pMw: pMw.toFixed(1),
      recWatt: pMw > 250 ? "0.5 W or higher" : "0.25 W (1/4 W) standard",
    };
  }, [vSupply, vForward, iMa]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          LED Series Resistor &amp; Power Calculator
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Calculate the exact current-limiting resistor (<span className="font-mono">R = (V_s − V_f)/I_f</span>) and resistor wattage for LEDs and Arduino/ESP32 pins.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => setVForward("2.0")}>Red/Yellow LED (2.0V)</Button>
        <Button type="button" variant="outline" size="sm" onClick={() => setVForward("3.2")}>Blue/White LED (3.2V)</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Lightbulb className="h-4 w-4 text-primary" />
            LED Circuit Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Supply Voltage V_s (V)</label>
              <Input type="number" step="any" min={0} value={vSupply} onChange={(e) => setVSupply(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">LED Forward V_f (V)</label>
              <Input type="number" step="any" min={0} value={vForward} onChange={(e) => setVForward(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Desired Current I_f (mA)</label>
              <Input type="number" step="any" min={0.1} value={iMa} onChange={(e) => setIMa(e.target.value)} />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary/10 p-4">
              <div className="text-xs text-muted-foreground">Required Resistor (R)</div>
              <div className="mt-1 text-2xl font-extrabold text-primary">{result.rOhm} Ω</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Resistor Power</div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">{result.pMw} mW</div>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <div className="text-xs text-muted-foreground">Recommended Rating</div>
              <div className="mt-1 text-sm font-bold text-foreground">{result.recWatt}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="led-zener-calculator"
        title="How to Choose an LED Series Resistor"
        steps={[
          "Enter Supply Voltage (e.g. 5V for Arduino Uno, 3.3V for ESP32).",
          "Select LED color preset or enter Forward Voltage V_f and Current (10–20 mA).",
          "Pick the nearest standard resistor value (e.g. 220 Ω or 330 Ω).",
        ]}
        faqs={[
          { question: "What happens if I omit the series resistor?", answer: "Excessive current will burn out the LED or damage the microcontroller GPIO pin." },
        ]}
        relatedLinks={[
          { href: "/tools/resistor-ohms-calculator", label: "Resistor & Ohm's Law" },
          { href: "/tools/voltage-divider-calculator", label: "Voltage & Current Divider" },
        ]}
      />
    </div>
  );
}
