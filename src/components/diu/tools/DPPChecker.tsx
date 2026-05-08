import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Package, Send, Info, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";

type RiskLevel = "Low" | "Medium" | "MediumHigh" | "High";

type Question = { id: number; key: string; label: string; options: string[]; risk: RiskLevel };
type Section = { title: string; sectionKey: string; questions: Question[] };

const sections: Section[] = [
  {
    title: "1. Applicability",
    sectionKey: "Applicability",
    questions: [
      { id: 1, key: "exporting", label: "Are you exporting physical products to the EU (directly or indirectly)?", options: ["Yes", "No"], risk: "Low" },
      { id: 2, key: "prioritySector", label: "Is your product in a priority sector (textiles, electronics, machinery, etc.)?", options: ["Yes", "No", "Not Sure"], risk: "Medium" },
      { id: 3, key: "checkedReq", label: "Have you checked if your product has a DPP requirement under ESPR or other EU law?", options: ["Yes", "No", "In Progress"], risk: "High" },
    ],
  },
  {
    title: "2. Role & Responsibility",
    sectionKey: "Role",
    questions: [
      { id: 4, key: "role", label: "Do you know your role (manufacturer, OEM, contract manufacturer)?", options: ["Yes", "No"], risk: "High" },
      { id: 5, key: "operator", label: "Do you know who is the \"economic operator\" in the EU?", options: ["Yes", "No", "Not Sure"], risk: "High" },
      { id: 6, key: "buyerAgreed", label: "Have you agreed with your EU buyer who will manage the DPP?", options: ["Yes", "No", "In Discussion"], risk: "High" },
    ],
  },
  {
    title: "3. Product Data Readiness",
    sectionKey: "Data",
    questions: [
      { id: 7, key: "productMaster", label: "Do you have a complete product master (SKU, materials, country of origin)?", options: ["Yes", "Partial", "No"], risk: "High" },
      { id: 8, key: "bom", label: "Do you have a Bill of Materials (BoM) at component level?", options: ["Yes", "Partial", "No"], risk: "High" },
      { id: 9, key: "reach", label: "Can you identify restricted/hazardous substances (REACH / RoHS)?", options: ["Yes", "Partial", "No"], risk: "High" },
      { id: 10, key: "envData", label: "Do you have environmental data (energy use, recycled content, etc.)?", options: ["Yes", "Partial", "No"], risk: "High" },
      { id: 11, key: "certs", label: "Are certificates stored centrally (ISO, GRS, OEKO-TEX)?", options: ["Yes", "Partial", "No"], risk: "MediumHigh" },
    ],
  },
  {
    title: "4. IT & Systems",
    sectionKey: "IT",
    questions: [
      { id: 12, key: "system", label: "Do you use any system (ERP / PLM / PIM / Excel) to manage product data?", options: ["ERP", "PLM", "PIM", "Excel Only", "No System"], risk: "MediumHigh" },
      { id: 13, key: "exportData", label: "Can you export structured data (Excel / CSV / API)?", options: ["Yes", "Partial", "No"], risk: "High" },
      { id: 14, key: "integrate", label: "Can your system integrate or link with external DPP platforms?", options: ["Yes", "Not Sure", "No"], risk: "MediumHigh" },
    ],
  },
  {
    title: "5. Governance & Compliance",
    sectionKey: "Governance",
    questions: [
      { id: 15, key: "owner", label: "Is there a person responsible for DPP/compliance?", options: ["Yes", "No"], risk: "High" },
      { id: 16, key: "updates", label: "Do you update product data when materials/suppliers change?", options: ["Always", "Sometimes", "No"], risk: "High" },
      { id: 17, key: "retention", label: "Do you store compliance data for 2–5 years?", options: ["Yes", "No"], risk: "MediumHigh" },
      { id: 18, key: "supplierData", label: "Do you collect supplier data (materials, substances)?", options: ["Yes", "Partial", "No"], risk: "High" },
    ],
  },
  {
    title: "6. Risk Awareness",
    sectionKey: "Risk",
    questions: [
      { id: 19, key: "rejection", label: "Do you understand DPP non-compliance can lead to shipment rejection?", options: ["Yes", "No"], risk: "High" },
      { id: 20, key: "buyerExp", label: "Are you aware of your EU buyers' DPP/compliance expectations?", options: ["Yes", "Partial", "No"], risk: "High" },
      { id: 21, key: "discussed", label: "Have you discussed DPP requirements with your EU buyers/importers?", options: ["Yes", "In Progress", "No"], risk: "High" },
    ],
  },
];

const riskWeights: Record<RiskLevel, number> = { Low: 1, Medium: 2, MediumHigh: 3, High: 5 };

const negativeAnswers = new Set(["No", "Not Sure", "Partial", "In Progress", "In Discussion", "Sometimes", "No System", "Excel Only", ""]);

const allQuestions = sections.flatMap((s) => s.questions);

const DPPChecker = () => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const fieldClass =
    "w-full px-4 py-2.5 bg-card border border-border rounded-lg text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:border-primary transition-colors";

  const result = useMemo(() => {
    let totalRisk = 0;
    let maxRisk = 0;
    const highGaps: number[] = [];
    const mediumGaps: number[] = [];

    allQuestions.forEach((q) => {
      const w = riskWeights[q.risk];
      maxRisk += w;
      const a = answers[q.key] ?? "";
      if (negativeAnswers.has(a)) {
        totalRisk += w;
        if (q.risk === "High") highGaps.push(q.id);
        else mediumGaps.push(q.id);
      }
    });

    const readiness = maxRisk ? Math.round(((maxRisk - totalRisk) / maxRisk) * 100) : 0;

    let verdict;
    if (readiness >= 80) {
      verdict = { hue: "172 66% 40%", label: "Highly Prepared", level: "Low", risk: "Low gap", Icon: CheckCircle2 };
    } else if (readiness >= 55) {
      verdict = { hue: "38 92% 50%", label: "Moderately Prepared", level: "Medium", risk: "Some gaps remain", Icon: AlertTriangle };
    } else {
      verdict = { hue: "0 72% 51%", label: "High Compliance Risk", level: "High", risk: "Significant gaps", Icon: XCircle };
    }

    let priorityArea = "General Readiness";
    if (highGaps.length >= 6) priorityArea = "Critical Data & Governance";
    else if (highGaps.length >= 3) priorityArea = "Supplier & Compliance Data";
    else if (mediumGaps.length >= 4) priorityArea = "Systems Integration";

    const findings: string[] = [];
    if (highGaps.includes(7) || highGaps.includes(8)) findings.push("Product master data and component-level traceability are incomplete.");
    if (highGaps.includes(9) || highGaps.includes(10)) findings.push("Environmental and hazardous substance data may not meet future DPP requirements.");
    if (highGaps.includes(13) || highGaps.includes(14)) findings.push("Current systems may not support structured DPP data exchange.");
    if (highGaps.includes(15) || highGaps.includes(16)) findings.push("Governance ownership and data maintenance processes are insufficient.");
    if (highGaps.includes(20) || highGaps.includes(21)) findings.push("EU buyer alignment on DPP expectations is not yet established.");
    if (findings.length === 0) findings.push("Your organization demonstrates strong foundational DPP readiness.");

    let recommendations: string[];
    if (readiness < 50) {
      recommendations = [
        "Establish centralized DPP governance immediately",
        "Build structured product master and BoM systems",
        "Map supplier substance and material data",
        "Prepare ERP/API integration capability",
        "Engage EU buyers on DPP obligations",
      ];
    } else if (readiness < 80) {
      recommendations = [
        "Improve supplier traceability processes",
        "Strengthen environmental data collection",
        "Formalize DPP ownership internally",
        "Test export/API compatibility with DPP platforms",
      ];
    } else {
      recommendations = [
        "Monitor evolving ESPR and DPP regulations",
        "Continue supplier onboarding and data validation",
        "Prepare for future third-party audits",
      ];
    }

    return { readiness, verdict, priorityArea, findings, recommendations };
  }, [answers]);

  const { readiness, verdict, priorityArea, findings, recommendations } = result;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="grid md:grid-cols-5 gap-5 animate-fade-in-up">
      <div className="md:col-span-3 bg-card border border-border rounded-xl p-6 lg:p-7 h-full">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <Package className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-display text-xl font-semibold text-foreground">EU Digital Product Passport (DPP) Readiness Checker</h3>
        </div>
        <p className="text-sm text-muted-foreground ml-12 mb-6">
          Quick assessment to evaluate preparedness for EU DPP requirements under ESPR and related regulations.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {sections.map((s) => (
            <div key={s.title}>
              <h4 className="text-sm font-semibold text-primary mb-3">{s.title}</h4>
              <div className="space-y-3">
                {s.questions.map((q) => (
                  <div key={q.key}>
                    <label className="block text-sm font-medium text-foreground mb-1.5">{q.label}</label>
                    <select
                      value={answers[q.key] || ""}
                      onChange={(e) => setAnswers({ ...answers, [q.key]: e.target.value })}
                      className={fieldClass}
                    >
                      <option value="">Select an answer</option>
                      {q.options.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button type="submit" variant="accent" className="px-6">
              <Send className="w-4 h-4" />
              Check DPP Readiness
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
        <div className="bg-gradient-soft border border-border rounded-xl p-4 h-full sticky top-32">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-display text-base font-semibold text-accent">DPP Readiness Report</h4>
            <span className="text-[9px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">
              {submitted ? "Result" : "Sample"}
            </span>
          </div>

          <div className="space-y-3 animate-fade-in-up">
            <div
              className="rounded-xl border overflow-hidden shadow-sm"
              style={{ borderColor: `hsl(${verdict.hue} / 0.35)` }}
            >
              <div
                className="px-3 py-2 flex items-center gap-2"
                style={{ background: `linear-gradient(90deg, hsl(${verdict.hue} / 0.95), hsl(${verdict.hue} / 0.7))` }}
              >
                <div className="w-7 h-7 rounded-md bg-white/20 backdrop-blur flex items-center justify-center shrink-0">
                  <verdict.Icon className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-semibold uppercase tracking-widest text-white/80">DPP Status</p>
                  <p className="font-display text-sm font-bold text-white leading-tight">{submitted ? verdict.label : "Awaiting Assessment"}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[9px] font-semibold uppercase tracking-widest text-white/80">Score</p>
                  <p className="font-display text-sm font-bold text-white leading-tight">{submitted ? `${readiness}%` : "--"}</p>
                </div>
              </div>

              <div
                className="grid grid-cols-2 divide-x"
                style={{ backgroundColor: `hsl(${verdict.hue} / 0.06)`, borderColor: `hsl(${verdict.hue} / 0.2)` }}
              >
                <div className="p-2.5">
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">Risk Level</p>
                  <p className="font-display text-[13px] font-bold leading-tight mt-0.5" style={{ color: `hsl(${verdict.hue})` }}>
                    {submitted ? verdict.level : "--"}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{verdict.risk}</p>
                </div>
                <div className="p-2.5" style={{ borderColor: `hsl(${verdict.hue} / 0.2)` }}>
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">Priority Area</p>
                  <p className="font-display text-[13px] font-bold leading-tight mt-0.5" style={{ color: `hsl(${verdict.hue})` }}>
                    {submitted ? priorityArea : "--"}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">focus next</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground mb-1.5">Key findings</p>
              <div
                className="rounded-lg p-3 border"
                style={{ backgroundColor: `hsl(${verdict.hue} / 0.05)`, borderColor: `hsl(${verdict.hue} / 0.25)` }}
              >
                <ul className="space-y-1.5 text-[11px] text-foreground leading-snug">
                  {(submitted ? findings : ["Complete the assessment to generate findings."]).map((b) => (
                    <li key={b} className="flex gap-1.5">
                      <span style={{ color: `hsl(${verdict.hue})` }}>•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground mb-1.5">Recommended next steps</p>
              <ul className="space-y-1 text-[11px] text-foreground leading-snug">
                {(submitted ? recommendations : ["Recommendations will appear after assessment."]).map((r) => (
                  <li key={r} className="flex gap-1.5">
                    <CheckCircle2 className="w-3 h-3 shrink-0 mt-0.5" style={{ color: `hsl(${verdict.hue})` }} />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            {!submitted && (
              <p className="flex items-start gap-1.5 text-[11px] text-muted-foreground leading-relaxed pt-1">
                <Info className="w-3 h-3 shrink-0 mt-0.5" />
                Submit the form to generate a tailored, risk-weighted readiness report.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DPPChecker;
