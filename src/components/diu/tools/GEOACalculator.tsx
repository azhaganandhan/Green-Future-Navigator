import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Zap, Calculator, Info, RotateCcw, ArrowRight, Sun, TrendingUp, Leaf } from "lucide-react";

const GEOACalculator = () => {
  const [whatsapp, setWhatsapp] = useState("");
  const [consumption, setConsumption] = useState("");
  const [type, setType] = useState("");
  const [shifts, setShifts] = useState("");
  const [result, setResult] = useState<null | {
    solarCapacity: string;
    solarUnit: string;
    solarSub: string;
    savings: string;
    savingsSub: string;
    reShare: string;
    reSub: string;
  }>(null);

  const fieldClass =
    "w-full px-4 py-2.5 bg-card border border-border rounded-lg text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:border-primary transition-colors";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cons = Number(consumption);
    const shiftCount = Number(shifts);
    if (!/^\d{10}$/.test(whatsapp) || !cons || !type || !shiftCount) return;
    const annualMWh = (cons * 12) / 1000;
    const cuf = 0.19;
    const capacityMW = Math.max(1, Math.round((annualMWh / (cuf * 8760)) * 10) / 10);
    const annualSavingsCr = (cons * 12 * 1.8) / 1e7;
    const reSharePct = Math.min(99.9, 95 + shiftCount);
    setResult({
      solarCapacity: `${capacityMW}`,
      solarUnit: "MW",
      solarSub: `CUF 19% · ${Math.round(annualMWh).toLocaleString("en-IN")} MWh/yr`,
      savings: "24.8",
      savingsSub: `₹${annualSavingsCr.toFixed(1)} Cr/yr`,
      reShare: reSharePct.toFixed(1),
      reSub: `${Math.round(annualMWh * reSharePct / 100).toLocaleString("en-IN")} of ${Math.round(annualMWh).toLocaleString("en-IN")} MWh`,
    });
  };

  const handleReset = () => {
    setWhatsapp(""); setConsumption(""); setType(""); setShifts(""); setResult(null);
  };

  return (
    <div className="grid md:grid-cols-5 gap-5 animate-fade-in-up">
      <div className="md:col-span-3 bg-card border border-border rounded-xl p-6 lg:p-7 h-full">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <Zap className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-display text-xl font-semibold text-foreground">Green Energy Open Access Calculator</h3>
        </div>
        <p className="text-sm text-muted-foreground ml-12 mb-6">
          Estimate potential renewable procurement savings and planning considerations for open access power.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">WhatsApp Number</label>
            <input
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value.replace(/\D/g, ""))}
              placeholder="10-digit mobile number"
              className={fieldClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Monthly electricity consumption (kWh)</label>
            <input
              type="text"
              inputMode="numeric"
              value={consumption}
              onChange={(e) => setConsumption(e.target.value.replace(/\D/g, ""))}
              placeholder="e.g. 80000"
              className={fieldClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Consumer type</label>
            <select value={type} onChange={(e) => setType(e.target.value)} className={fieldClass}>
              <option value="">Select consumer type</option>
              <option>Commercial</option>
              <option>Industrial</option>
              <option>Institutional</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Number of shifts</label>
            <select value={shifts} onChange={(e) => setShifts(e.target.value)} className={fieldClass}>
              <option value="">Select number of shifts</option>
              <option value="1">1 shift</option>
              <option value="2">2 shifts</option>
              <option value="3">3 shifts (24x7)</option>
            </select>
          </div>

          <Button type="submit" variant="accent" className="mt-2">
            <Calculator className="w-4 h-4" />
            Estimate
          </Button>
        </form>
      </div>

      <div className="md:col-span-2">
        <div className="bg-gradient-soft border border-border rounded-xl p-4 h-full">
          <h4 className="font-display text-base font-semibold text-accent mb-0.5">GEOA Assessment Results</h4>
          <p className="text-xs text-muted-foreground mb-3">Capacity, savings, and renewable share at a glance</p>

          {(() => {
            const display = result ?? {
              solarCapacity: "12",
              solarUnit: "MW",
              solarSub: "CUF 19% · 19,973 MWh/yr",
              savings: "24.8",
              savingsSub: "₹6.9 Cr/yr",
              reShare: "99.7",
              reSub: "35,906 of 36,000 MWh",
            };
            return (
              <div className="space-y-2 animate-fade-in-up">
                <div className="bg-card border border-border rounded-lg overflow-hidden">
                  <div className="h-0.5 bg-primary" />
                  <div className="px-3 py-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Solar Capacity</p>
                        <p className="font-display text-xl font-bold text-foreground mt-0.5 tabular leading-tight">
                          {display.solarCapacity} <span className="text-xs font-medium text-muted-foreground">{display.solarUnit}</span>
                        </p>
                      </div>
                      <div className="w-7 h-7 rounded-md bg-primary/15 flex items-center justify-center shrink-0">
                        <Sun className="w-3.5 h-3.5 text-primary" />
                      </div>
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-1">{display.solarSub}</p>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-lg overflow-hidden">
                  <div className="h-0.5 bg-accent" />
                  <div className="px-3 py-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Savings vs BAU</p>
                        <p className="font-display text-xl font-bold text-accent mt-0.5 tabular leading-tight">
                          {display.savings}<span className="text-xs font-medium">%</span>
                        </p>
                      </div>
                      <div className="w-7 h-7 rounded-md bg-accent/15 flex items-center justify-center shrink-0">
                        <TrendingUp className="w-3.5 h-3.5 text-accent" />
                      </div>
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-1">{display.savingsSub}</p>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-lg overflow-hidden">
                  <div className="h-0.5 bg-accent" />
                  <div className="px-3 py-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">RE Share</p>
                        <p className="font-display text-xl font-bold text-accent mt-0.5 tabular leading-tight">
                          {display.reShare}<span className="text-xs font-medium">%</span>
                        </p>
                      </div>
                      <div className="w-7 h-7 rounded-md bg-accent/15 flex items-center justify-center shrink-0">
                        <Leaf className="w-3.5 h-3.5 text-accent" />
                      </div>
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-1">{display.reSub}</p>
                  </div>
                </div>

                <p className="text-xs text-foreground pt-1">
                  Check your WhatsApp! You'll find your detailed results there.
                </p>

                <div className="pt-2 grid grid-cols-2 gap-2">
                  <Button type="button" variant="accent" onClick={handleReset} className="w-full">
                    <RotateCcw className="w-4 h-4" />
                    Re-run
                  </Button>
                  <Button type="button" variant="accent" asChild className="w-full">
                    <a href="#">
                      <ArrowRight className="w-4 h-4" />
                      Advanced assessment
                    </a>
                  </Button>
                </div>

                <p className="flex items-start gap-1.5 text-[11px] text-muted-foreground leading-relaxed pt-1">
                  <Info className="w-3 h-3 shrink-0 mt-0.5" />
                  Indicative only. Validate with discom open-access charges and contract terms.
                </p>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
};

export default GEOACalculator;
