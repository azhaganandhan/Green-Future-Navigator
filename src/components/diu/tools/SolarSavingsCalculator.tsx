import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sun, Calendar, Calculator, Info, Wallet, RotateCcw, ArrowRight } from "lucide-react";

type Category = "Residential" | "Commercial" | "Industrial" | "Institutional";

interface FormData {
  whatsapp: string;
  pincode: string;
  bill: string;
  category: Category | "";
  shifts: string;
}

interface Errors {
  whatsapp?: string;
  pincode?: string;
  bill?: string;
  category?: string;
  shifts?: string;
}

interface Results {
  systemSize: string;
  monthlySavings: string;
  annualSavings: string;
  payback: string;
  nextStep: string;
}

const nextStepMap: Record<Category, string> = {
  Residential: "Request a rooftop suitability assessment",
  Commercial: "Evaluate rooftop solar against daytime load profile",
  Industrial: "Review rooftop solar along with open access and storage options",
  Institutional: "Assess phased deployment across facilities",
};

const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.round(n));

const SolarSavingsCalculator = () => {
  const [data, setData] = useState<FormData>({ whatsapp: "", pincode: "", bill: "", category: "", shifts: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [results, setResults] = useState<Results | null>(null);

  const validate = (d: FormData): Errors => {
    const e: Errors = {};
    if (!/^\d{10}$/.test(d.whatsapp)) e.whatsapp = "Enter a valid 10-digit number";
    if (!/^\d{6}$/.test(d.pincode)) e.pincode = "Enter a valid 6-digit pincode";
    const bill = Number(d.bill);
    if (!d.bill || isNaN(bill) || bill <= 0) e.bill = "Enter a positive amount";
    if (!d.category) e.category = "Select a category";
    if (!d.shifts) e.shifts = "Select number of shifts";
    return e;
  };

  const update = (field: keyof FormData, value: string) => {
    const next = { ...data, [field]: value };
    setData(next);
    if (touched[field]) setErrors(validate(next));
  };

  const blur = (field: keyof FormData) => {
    setTouched({ ...touched, [field]: true });
    setErrors(validate(data));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ whatsapp: true, pincode: true, bill: true, category: true, shifts: true });
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const bill = Number(data.bill);
    const tariff = data.category === "Residential" ? 7 : data.category === "Commercial" ? 9 : 8;
    const monthlyConsumption = bill / tariff;
    const sizeKw = Math.max(1, Math.round((monthlyConsumption / 120) * 10) / 10);
    const monthlySavings = bill * 0.78;
    const annualSavings = monthlySavings * 12;
    const capex = sizeKw * 55000;
    const paybackYears = capex / annualSavings;

    setResults({
      systemSize: `${sizeKw.toFixed(1)} kW`,
      monthlySavings: `₹${formatINR(monthlySavings)}`,
      annualSavings: `₹${formatINR(annualSavings)}`,
      payback: `${paybackYears.toFixed(1)} years`,
      nextStep: nextStepMap[data.category as Category],
    });
  };

  const handleReset = () => {
    setData({ whatsapp: "", pincode: "", bill: "", category: "", shifts: "" });
    setErrors({});
    setTouched({});
    setResults(null);
  };

  const fieldClass = (err?: string) =>
    `w-full px-4 py-2.5 bg-card border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:border-primary transition-colors ${
      err ? "border-destructive" : "border-border"
    }`;

  return (
    <div className="grid md:grid-cols-5 gap-5 animate-fade-in-up">
      <div className="md:col-span-3 bg-card border border-border rounded-xl p-6 lg:p-7 h-full">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <Sun className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-display text-xl font-semibold text-foreground">Rooftop Solar Calculator</h3>
        </div>
        <p className="text-sm text-muted-foreground ml-12 mb-6">
          Enter a few details to get an indicative rooftop solar estimate.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="whatsapp" className="block text-sm font-medium text-foreground mb-1.5">
              WhatsApp Number <span className="text-destructive">*</span>
            </label>
            <input
              id="whatsapp"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={data.whatsapp}
              onChange={(e) => update("whatsapp", e.target.value.replace(/\D/g, ""))}
              onBlur={() => blur("whatsapp")}
              placeholder="10-digit mobile number"
              className={fieldClass(errors.whatsapp)}
            />
            {errors.whatsapp && <p className="text-xs text-destructive mt-1">{errors.whatsapp}</p>}
          </div>

          <div>
            <label htmlFor="pincode" className="block text-sm font-medium text-foreground mb-1.5">
              Pincode <span className="text-destructive">*</span>
            </label>
            <input
              id="pincode"
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={data.pincode}
              onChange={(e) => update("pincode", e.target.value.replace(/\D/g, ""))}
              onBlur={() => blur("pincode")}
              placeholder="e.g. 600001"
              className={fieldClass(errors.pincode)}
            />
            {errors.pincode && <p className="text-xs text-destructive mt-1">{errors.pincode}</p>}
          </div>

          <div>
            <label htmlFor="bill" className="block text-sm font-medium text-foreground mb-1.5">
              Average monthly electricity bill (₹) <span className="text-destructive">*</span>
            </label>
            <input
              id="bill"
              type="text"
              inputMode="numeric"
              value={data.bill}
              onChange={(e) => update("bill", e.target.value.replace(/\D/g, ""))}
              onBlur={() => blur("bill")}
              placeholder="e.g. 12000"
              className={fieldClass(errors.bill)}
            />
            {errors.bill && <p className="text-xs text-destructive mt-1">{errors.bill}</p>}
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-foreground mb-1.5">
              Consumer Category <span className="text-destructive">*</span>
            </label>
            <select
              id="category"
              value={data.category}
              onChange={(e) => update("category", e.target.value)}
              onBlur={() => blur("category")}
              className={fieldClass(errors.category)}
            >
              <option value="">---Select your Consumer Type---</option>
              <option>Residential</option>
              <option>Commercial</option>
              <option>Industrial</option>
              <option>Institutional</option>
            </select>
            {errors.category && <p className="text-xs text-destructive mt-1">{errors.category}</p>}
          </div>

          <div>
            <label htmlFor="shifts" className="block text-sm font-medium text-foreground mb-1.5">
              Number of shifts <span className="text-destructive">*</span>
            </label>
            <select
              id="shifts"
              value={data.shifts}
              onChange={(e) => update("shifts", e.target.value)}
              onBlur={() => blur("shifts")}
              className={fieldClass(errors.shifts)}
            >
              <option value="">Select number of shifts</option>
              <option value="1">1 shift</option>
              <option value="2">2 shifts</option>
              <option value="3">3 shifts (24x7)</option>
            </select>
            {errors.shifts && <p className="text-xs text-destructive mt-1">{errors.shifts}</p>}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button type="submit" variant="accent" className="px-6">
              <Calculator className="w-4 h-4" />
              Calculate
            </Button>
            <button
              type="button"
              onClick={handleReset}
              className="text-sm text-muted-foreground hover:text-foreground underline-offset-4 hover:underline transition-colors"
            >
              Reset
            </button>
          </div>
        </form>
      </div>

      <div className="md:col-span-2">
        <div className="bg-gradient-soft border border-border rounded-xl p-4 h-full">
          <h4 className="font-display text-base font-semibold text-accent mb-3">Rooftop Solar Savings</h4>

          {(() => {
            const display = results ?? {
              systemSize: "35.08 kW",
              payback: "2.56 Years",
              monthlySavings: "₹43,059",
              annualSavings: "₹5,16,708",
              nextStep: "",
            };
            return (
              <div className="space-y-2 animate-fade-in-up">
                <div className="bg-card border border-border rounded-lg p-2.5 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-md bg-accent/10 flex items-center justify-center shrink-0">
                    <Sun className="w-4 h-4 text-accent" />
                  </div>
                  <div className="leading-tight">
                    <p className="font-display text-base font-semibold text-accent tabular">{display.systemSize}</p>
                    <p className="text-xs text-foreground">Solar Capacity</p>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-lg p-2.5 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-md bg-accent/10 flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4 text-accent" />
                  </div>
                  <div className="leading-tight">
                    <p className="font-display text-base font-semibold text-accent tabular">{display.payback}</p>
                    <p className="text-xs text-foreground">Payback</p>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-lg p-2.5 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-md bg-accent/10 flex items-center justify-center shrink-0">
                    <Wallet className="w-4 h-4 text-accent" />
                  </div>
                  <div className="leading-tight">
                    <p className="font-display text-base font-semibold text-accent tabular">{display.annualSavings}</p>
                    <p className="text-xs text-foreground">Annual Savings</p>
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
                  Indicative only — validate with site-specific technical and tariff inputs.
                </p>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
};

export default SolarSavingsCalculator;
