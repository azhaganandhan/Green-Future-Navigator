import { useState } from "react";
import { Sun, Globe, Zap, Package, Trees, ChevronDown } from "lucide-react";
import SolarSavingsCalculator from "./tools/SolarSavingsCalculator";
import CBAMChecker from "./tools/CBAMChecker";
import GEOACalculator from "./tools/GEOACalculator";
import DPPChecker from "./tools/DPPChecker";
import EUDRChecker from "./tools/EUDRChecker";

type ToolId = "solar" | "cbam" | "geoa" | "dpp" | "eudr";

const tools: { id: ToolId; icon: typeof Sun; title: string; desc: string }[] = [
  {
    id: "cbam",
    icon: Globe,
    title: "EU CBAM Compliance Checker",
    desc: "A guided tool to help identify exposure to carbon-related export reporting requirements.",
  },
  {
    id: "dpp",
    icon: Package,
    title: "EU DPP Readiness Checker",
    desc: "Assess preparedness for EU Digital Product Passport requirements under ESPR and related regulations.",
  },
  {
    id: "eudr",
    icon: Trees,
    title: "EU Deforestation Regulation Readiness",
    desc: "Risk-weighted check for EUDR traceability, geolocation, and due diligence compliance.",
  },
  {
    id: "solar",
    icon: Sun,
    title: "Rooftop Solar Savings Calculator",
    desc: "Estimate indicative solar system size, electricity savings, and payback using basic site and bill details.",
  },
  {
    id: "geoa",
    icon: Zap,
    title: "Green Energy Open Access Calculator",
    desc: "Explore indicative savings and procurement planning pathways for renewable power through open access.",
  },
];

const ToolsCalculators = () => {
  const [active, setActive] = useState<ToolId>("solar");

  const handleOpen = (id: ToolId) => {
    if (id === active) return;
    setActive(id);
    setTimeout(() => {
      document.getElementById("tool-panel")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 50);
  };

  return (
    <section id="tools" className="py-16 md:py-20 bg-background scroll-mt-32">
      <div className="container mx-auto">
        <div className="max-w-2xl mb-10">
          <span className="text-primary text-xs font-semibold tracking-wider uppercase">Tools</span>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mt-2 leading-tight">
            Interactive Tools &amp; Calculators
          </h2>
          <p className="text-muted-foreground mt-3 leading-relaxed">
            Use practical decision-support tools to estimate compliance implications,
            renewable energy options, and potential cost savings.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {tools.map((tool) => {
            const isActive = active === tool.id;
            return (
              <button
                key={tool.id}
                onClick={() => handleOpen(tool.id)}
                aria-expanded={isActive}
                aria-controls="tool-panel"
                className={`group text-left rounded-xl p-5 transition-all duration-200 border ${
                  isActive
                    ? "bg-primary text-primary-foreground border-primary shadow-lift"
                    : "bg-card border-border hover:border-primary/30 hover:shadow-card"
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                      isActive ? "bg-primary-foreground/15" : "bg-primary/8"
                    }`}
                  >
                    <tool.icon
                      className={`w-5 h-5 ${isActive ? "text-primary-foreground" : "text-primary"}`}
                      strokeWidth={1.75}
                    />
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      isActive
                        ? "rotate-180 text-primary-foreground/70"
                        : "text-muted-foreground"
                    }`}
                  />
                </div>
                <h3
                  className={`font-display text-base font-semibold leading-snug mb-2 ${
                    isActive ? "text-primary-foreground" : "text-foreground"
                  }`}
                >
                  {tool.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    isActive ? "text-primary-foreground/75" : "text-muted-foreground"
                  }`}
                >
                  {tool.desc}
                </p>
                <span
                  className={`inline-block mt-4 text-xs font-semibold ${
                    isActive ? "text-primary-foreground" : "text-primary"
                  }`}
                >
                  {isActive ? "Tool open below ↓" : "Open tool →"}
                </span>
              </button>
            );
          })}
        </div>

        <div id="tool-panel" className="scroll-mt-32">
          {active === "solar" && <SolarSavingsCalculator />}
          {active === "cbam" && <CBAMChecker />}
          {active === "geoa" && <GEOACalculator />}
          {active === "dpp" && <DPPChecker />}
          {active === "eudr" && <EUDRChecker />}
        </div>
      </div>
    </section>
  );
};

export default ToolsCalculators;
