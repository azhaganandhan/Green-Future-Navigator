import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Send, Info, RotateCcw, ArrowRight, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";

type YesNo = "" | "Yes" | "No";

const CBAMChecker = () => {
  const [importing, setImporting] = useState<YesNo>("");
  const [declarant, setDeclarant] = useState<YesNo>("");
  const [sector, setSector] = useState("");
  const [cnCode, setCnCode] = useState("");
  const [origin, setOrigin] = useState("");
  const [result, setResult] = useState<null | {
    type: "subject" | "not-subject" | "review";
    message: string;
  }>(null);

  const fieldClass =
    "w-full px-4 py-2.5 bg-card border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:border-primary transition-colors";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (importing === "No" || declarant === "No") {
      setResult({
        type: "not-subject",
        message: "Likely not subject to CBAM based on these answers.",
      });
    } else if (
      importing === "Yes" &&
      declarant === "Yes" &&
      sector &&
      sector !== "Other / Not sure" &&
      cnCode.trim()
    ) {
      setResult({
        type: "subject",
        message: "Likely subject to CBAM. Please confirm using the exact CN code and official EU lists.",
      });
    } else {
      setResult({
        type: "review",
        message: "Needs further review. Please check the CN code and official CBAM scope.",
      });
    }
  };

  const handleReset = () => {
    setImporting("");
    setDeclarant("");
    setSector("");
    setCnCode("");
    setOrigin("");
    setResult(null);
  };

  return (
    <div className="grid md:grid-cols-5 gap-5 animate-fade-in-up">
      <div className="md:col-span-3 bg-card border border-border rounded-xl p-6 lg:p-7 h-full">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-display text-xl font-semibold text-foreground">EU CBAM Compliance Checker</h3>
        </div>
        <p className="text-sm text-muted-foreground ml-12 mb-6">
          Quick screening to indicate whether your imports may be in scope of CBAM.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Is the company importing goods into the EU?
            </label>
            <select
              value={importing}
              onChange={(e) => setImporting(e.target.value as YesNo)}
              className={fieldClass}
            >
              <option value="">Select an answer</option>
              <option>Yes</option>
              <option>No</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Is the company responsible for the EU import declaration (EU-based or indirect customs representative)?
            </label>
            <select
              value={declarant}
              onChange={(e) => setDeclarant(e.target.value as YesNo)}
              className={fieldClass}
            >
              <option value="">Select an answer</option>
              <option>Yes</option>
              <option>No</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Product sector</label>
            <select value={sector} onChange={(e) => setSector(e.target.value)} className={fieldClass}>
              <option value="">Select product sector</option>
              <option>Cement</option>
              <option>Iron and steel</option>
              <option>Aluminium</option>
              <option>Fertilisers</option>
              <option>Electricity</option>
              <option>Hydrogen</option>
              <option>Other / Not sure</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Product CN code</label>
            <input
              type="text"
              value={cnCode}
              onChange={(e) => setCnCode(e.target.value)}
              placeholder="e.g. 7208 51"
              className={fieldClass}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Country of origin</label>
            <input
              type="text"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              placeholder="e.g. India"
              className={fieldClass}
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button type="submit" variant="accent" className="px-6">
              <Send className="w-4 h-4" />
              Check CBAM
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
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-display text-base font-semibold text-accent">CBAM Quick Check Report</h4>
            <span className="text-[9px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">
              Sample
            </span>
          </div>

          {!result ? (
            (() => {
              const hue = "172 66% 40%";
              return (
                <div className="space-y-3 animate-fade-in-up">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span
                        className="inline-flex items-center justify-center w-4 h-4 rounded-full text-[9px] font-bold text-white"
                        style={{ backgroundColor: `hsl(${hue})` }}
                      >
                        1
                      </span>
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                        Verdict
                      </p>
                    </div>

                    <div
                      className="rounded-xl border overflow-hidden shadow-sm"
                      style={{ borderColor: `hsl(${hue} / 0.35)` }}
                    >
                      <div
                        className="px-3 py-2 flex items-center gap-2"
                        style={{
                          background: `linear-gradient(90deg, hsl(${hue} / 0.95), hsl(${hue} / 0.7))`,
                        }}
                      >
                        <div className="w-7 h-7 rounded-md bg-white/20 backdrop-blur flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[9px] font-semibold uppercase tracking-widest text-white/80">
                            CBAM Status
                          </p>
                          <p className="font-display text-sm font-bold text-white leading-tight">
                            Likely subject to CBAM
                          </p>
                        </div>
                      </div>

                      <div
                        className="grid grid-cols-2 divide-x"
                        style={{
                          backgroundColor: `hsl(${hue} / 0.06)`,
                          borderColor: `hsl(${hue} / 0.2)`,
                        }}
                      >
                        <div className="p-2.5">
                          <p className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Result
                          </p>
                          <p
                            className="font-display text-[13px] font-bold leading-tight mt-0.5"
                            style={{ color: `hsl(${hue})` }}
                          >
                            Likely subject
                          </p>
                          <p className="text-[10px] text-muted-foreground mt-0.5">to CBAM</p>
                        </div>
                        <div
                          className="p-2.5"
                          style={{ borderColor: `hsl(${hue} / 0.2)` }}
                        >
                          <p className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Risk level
                          </p>
                          <p
                            className="font-display text-[13px] font-bold leading-tight mt-0.5"
                            style={{ color: `hsl(${hue})` }}
                          >
                            High
                          </p>
                          <p className="text-[10px] text-muted-foreground mt-0.5">CBAM obligations likely</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span
                        className="inline-flex items-center justify-center w-4 h-4 rounded-full text-[9px] font-bold text-white"
                        style={{ backgroundColor: `hsl(${hue})` }}
                      >
                        2
                      </span>
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                        Basis for this result
                      </p>
                    </div>
                    <div
                      className="rounded-lg p-3 border space-y-2"
                      style={{
                        backgroundColor: `hsl(${hue} / 0.05)`,
                        borderColor: `hsl(${hue} / 0.25)`,
                      }}
                    >
                      <ul className="space-y-1.5 text-[11px] text-foreground leading-snug">
                        {[
                          "The company imports goods into the EU customs territory.",
                          "The company appears to be responsible for the EU import declaration (or uses an indirect customs representative linked to it).",
                          "The product sector (iron and steel) is currently covered by CBAM.",
                          "The country of origin (India) is a non-EU third country, so CBAM may apply to imports of covered goods from this origin.",
                        ].map((b) => (
                          <li key={b} className="flex gap-1.5">
                            <span style={{ color: `hsl(${hue})` }}>•</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      <p
                        className="text-[11px] text-foreground leading-snug pt-2 border-t"
                        style={{ borderColor: `hsl(${hue} / 0.2)` }}
                      >
                        Because all basic conditions for CBAM scope appear to be met, this import is{" "}
                        <span className="font-semibold" style={{ color: `hsl(${hue})` }}>
                          likely subject to CBAM
                        </span>
                        , subject to confirmation using the exact CN code and official EU lists.
                      </p>
                    </div>
                  </div>

                  <p className="flex items-start gap-1.5 text-[11px] text-muted-foreground leading-relaxed pt-1">
                    <Info className="w-3 h-3 shrink-0 mt-0.5" />
                    Sample only — submit the form to generate a tailored report.
                  </p>
                </div>
              );
            })()
          ) : (
            (() => {
              const palette =
                result.type === "subject"
                  ? { hue: "172 66% 40%", label: "Likely subject to CBAM", risk: "High likelihood of CBAM obligations", Icon: CheckCircle2 }
                  : result.type === "not-subject"
                  ? { hue: "215 14% 45%", label: "Likely not subject to CBAM", risk: "Low likelihood of CBAM obligations", Icon: XCircle }
                  : { hue: "38 92% 50%", label: "Needs further review", risk: "Uncertain — additional checks required", Icon: AlertTriangle };
              const { hue, label, risk, Icon: StatusIcon } = palette;

              const details = [
                { label: "Imports into EU", value: importing || "—" },
                { label: "Responsible for EU import declaration (EU-based or indirect representative)", value: declarant || "—" },
                { label: "Product sector", value: sector || "—" },
                { label: "Product CN code", value: cnCode.trim() || "—" },
                { label: "Country of origin", value: origin.trim() || "—" },
              ];

              return (
                <div className="space-y-3 animate-fade-in-up">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground mb-1.5">
                      1. Verdict
                    </p>
                    <div
                      className="rounded-lg p-3 border"
                      style={{
                        backgroundColor: `hsl(${hue} / 0.08)`,
                        borderColor: `hsl(${hue} / 0.3)`,
                      }}
                    >
                      <div className="flex items-start gap-2.5">
                        <div
                          className="w-8 h-8 rounded-md flex items-center justify-center shrink-0"
                          style={{ backgroundColor: `hsl(${hue} / 0.2)` }}
                        >
                          <StatusIcon className="w-4 h-4" style={{ color: `hsl(${hue})` }} />
                        </div>
                        <div className="min-w-0 space-y-1">
                          <div className="leading-tight">
                            <p className="text-[10px] font-medium text-muted-foreground">Result</p>
                            <p className="font-display text-sm font-semibold text-foreground">
                              {label}
                            </p>
                          </div>
                          <div className="leading-tight">
                            <p className="text-[10px] font-medium text-muted-foreground">Risk level</p>
                            <p className="text-xs font-medium" style={{ color: `hsl(${hue})` }}>
                              {risk}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground mb-1.5">
                      2. Company and import details
                    </p>
                    <div className="bg-card border border-border rounded-lg divide-y divide-border">
                      {details.map((d) => (
                        <div key={d.label} className="flex items-start justify-between gap-2 px-2.5 py-1.5">
                          <span className="text-[11px] text-muted-foreground leading-snug">{d.label}</span>
                          <span className="text-[11px] font-medium text-foreground text-right leading-snug">{d.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {result.type === "subject" && (
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground mb-1.5">
                        3. Basis for this result
                      </p>
                      <div
                        className="rounded-lg p-3 border space-y-2"
                        style={{
                          backgroundColor: `hsl(${hue} / 0.05)`,
                          borderColor: `hsl(${hue} / 0.25)`,
                        }}
                      >
                        <ul className="space-y-1.5 text-[11px] text-foreground leading-snug">
                          <li className="flex gap-1.5">
                            <span style={{ color: `hsl(${hue})` }}>•</span>
                            <span>The company imports goods into the EU customs territory.</span>
                          </li>
                          <li className="flex gap-1.5">
                            <span style={{ color: `hsl(${hue})` }}>•</span>
                            <span>The company appears to be responsible for the EU import declaration (or uses an indirect customs representative linked to it).</span>
                          </li>
                          <li className="flex gap-1.5">
                            <span style={{ color: `hsl(${hue})` }}>•</span>
                            <span>The product sector ({(sector || "—").toLowerCase()}) is currently covered by CBAM.</span>
                          </li>
                          <li className="flex gap-1.5">
                            <span style={{ color: `hsl(${hue})` }}>•</span>
                            <span>The country of origin ({origin.trim() || "—"}) is a non-EU third country, so CBAM may apply to imports of covered goods from this origin.</span>
                          </li>
                        </ul>
                        <p className="text-[11px] text-foreground leading-snug pt-2 border-t" style={{ borderColor: `hsl(${hue} / 0.2)` }}>
                          Because all basic conditions for CBAM scope appear to be met, this import is{" "}
                          <span className="font-semibold" style={{ color: `hsl(${hue})` }}>likely subject to CBAM</span>, subject to confirmation using the exact CN code and official EU lists.
                        </p>
                      </div>
                    </div>
                  )}

                  <p className="text-xs text-foreground pt-1">
                    Check your WhatsApp! You'll find your detailed results there.
                  </p>

                  <div className="pt-1 grid grid-cols-2 gap-2">
                    <Button type="button" variant="accent" onClick={handleReset} className="w-full">
                      <RotateCcw className="w-4 h-4" />
                      Reset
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
                    Indicative screening only — confirm with official EU CBAM regulation and CN code lists.
                  </p>
                </div>
              );
            })()
          )}
        </div>
      </div>
    </div>
  );
};

export default CBAMChecker;
