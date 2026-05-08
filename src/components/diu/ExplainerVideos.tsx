import { useState } from "react";
import { Play, FileText, Download, Clock } from "lucide-react";

const videos = [
  { title: "Understanding EU CBAM", duration: "5:12" },
  { title: "What is a Digital Product Passport?", duration: "4:48" },
  { title: "EUDR for exporters", duration: "6:05" },
  { title: "Green Energy Open Access explained", duration: "5:28" },
  { title: "Rooftop solar for industry", duration: "4:22" },
  { title: "ESG disclosure essentials", duration: "5:40" },
  { title: "Carbon accounting basics", duration: "4:15" },
  { title: "Scope 1, 2, 3 emissions", duration: "6:30" },
  { title: "India carbon market overview", duration: "5:05" },
  { title: "Battery storage for industry", duration: "4:55" },
];

const downloads = [
  { title: "CBAM guidance note", summary: "Scope, CN codes, and reporting checklist for Tamil Nadu exporters.", size: "1.4 MB" },
  { title: "DPP readiness checklist", summary: "Data fields and traceability questions to assess product readiness.", size: "820 KB" },
  { title: "EUDR summary brief", summary: "Practical guide on due diligence and supply-chain documentation.", size: "1.1 MB" },
  { title: "GEOA planning note", summary: "Procurement models, eligibility, and indicative cost build-up.", size: "960 KB" },
  { title: "Rooftop solar decision checklist", summary: "Site, technical, financial, and contracting checks for plants.", size: "1.2 MB" },
];

const ExplainerVideos = () => {
  const [tab, setTab] = useState<"videos" | "downloads">("videos");

  return (
    <section id="resources" className="py-16 md:py-20 bg-gradient-soft scroll-mt-32">
      <div className="container mx-auto">
        <div className="max-w-2xl mb-8">
          <span className="text-primary text-xs font-semibold tracking-wider uppercase">Resources</span>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mt-2 leading-tight">
            Explainer Videos &amp; Guidance Notes
          </h2>
          <p className="text-muted-foreground mt-3 leading-relaxed">
            Access practical explainers, guidance notes, checklists, and reference material to support
            decarbonisation planning and compliance readiness.
          </p>
        </div>

        <div className="inline-flex items-center bg-card border border-border rounded-lg p-1 mb-6">
          {(["videos", "downloads"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors capitalize ${
                tab === t
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "videos" ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 animate-fade-in">
            {videos.map((v) => (
              <a
                key={v.title}
                href="#"
                className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary/30 hover:shadow-card transition-all"
              >
                <div className="relative aspect-video bg-gradient-hero overflow-hidden">
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 1px 1px, hsl(var(--primary-foreground)) 1px, transparent 0)",
                      backgroundSize: "12px 12px",
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-9 h-9 rounded-full bg-primary-foreground/95 flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform">
                      <Play className="w-4 h-4 text-primary fill-primary ml-0.5" />
                    </div>
                  </div>
                  <span className="absolute bottom-1.5 right-1.5 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-foreground/75 text-primary-foreground text-[10px] font-medium tabular">
                    <Clock className="w-2.5 h-2.5" /> {v.duration}
                  </span>
                </div>
                <div className="px-2.5 py-2">
                  <h3 className="font-display text-xs font-semibold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                    {v.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
            {downloads.map((d) => (
              <a
                key={d.title}
                href="#"
                className="group bg-card border border-border rounded-xl p-5 hover:border-primary/30 hover:shadow-card transition-all flex gap-4"
              >
                <div className="w-10 h-12 rounded-md bg-primary/8 border border-primary/15 flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-sm font-semibold text-foreground leading-snug">
                      {d.title}
                    </h3>
                    <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-muted text-muted-foreground shrink-0">
                      PDF
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{d.summary}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-[11px] text-muted-foreground tabular">{d.size}</span>
                    <span className="inline-flex items-center gap-1 text-primary text-xs font-semibold">
                      Download <Download className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ExplainerVideos;
