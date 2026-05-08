import { useParams, Link } from "react-router-dom";
import { ArrowLeft, FileText, HelpCircle, ClipboardList, BookOpen, Download, Globe, FileBarChart, Trees, Sun, Zap } from "lucide-react";
import Navbar from "@/components/diu/Navbar";
import Footer from "@/components/diu/Footer";

type Resource = {
  title: string;
  desc: string;
  icon: typeof FileText;
  filename: string;
};

type Theme = {
  slug: string;
  title: string;
  short: string;
  desc: string;
  icon: typeof Globe;
  resources: Resource[];
};

const baseResources = (prefix: string): Resource[] => [
  {
    title: "Introduction",
    desc: "Overview of the regulation, who it applies to, and why it matters for Tamil Nadu businesses.",
    icon: BookOpen,
    filename: `${prefix}-introduction.pdf`,
  },
  {
    title: "Frequently Asked Questions",
    desc: "Common questions from exporters and manufacturers, answered concisely.",
    icon: HelpCircle,
    filename: `${prefix}-faq.pdf`,
  },
  {
    title: "Fact Sheet",
    desc: "Key figures, timelines, scope, and obligations on a single reference sheet.",
    icon: ClipboardList,
    filename: `${prefix}-fact-sheet.pdf`,
  },
  {
    title: "Step-by-Step Guide",
    desc: "Practical workflow to assess exposure, prepare data, and build internal capacity.",
    icon: FileText,
    filename: `${prefix}-step-by-step-guide.pdf`,
  },
];

const themes: Theme[] = [
  {
    slug: "cbam",
    title: "EU Carbon Border Adjustment Mechanism (EU CBAM)",
    short: "EU CBAM",
    desc: "Track carbon-related trade exposure and prepare for reporting requirements.",
    icon: Globe,
    resources: baseResources("cbam"),
  },
  {
    slug: "dpp",
    title: "EU Digital Product Passport (DPP)",
    short: "EU DPP",
    desc: "Understand emerging product transparency and traceability expectations.",
    icon: FileBarChart,
    resources: baseResources("dpp"),
  },
  {
    slug: "eudr",
    title: "EU Deforestation Regulation (EUDR)",
    short: "EUDR",
    desc: "Review supply-chain implications for products linked to land-use risk.",
    icon: Trees,
    resources: baseResources("eudr"),
  },
  {
    slug: "geoa",
    title: "Green Energy Open Access (GEOA)",
    short: "GEOA",
    desc: "Explore pathways to procure renewable power beyond conventional supply.",
    icon: Zap,
    resources: baseResources("geoa"),
  },
  {
    slug: "rooftop-solar",
    title: "Rooftop Solar",
    short: "Rooftop Solar",
    desc: "Estimate on-site solar potential, savings, and next-step options.",
    icon: Sun,
    resources: baseResources("rooftop-solar"),
  },
];

export const themeSlugs = themes.map((t) => ({ slug: t.slug, title: t.title }));

const ThemeResources = () => {
  const { slug } = useParams<{ slug: string }>();
  const theme = themes.find((t) => t.slug === slug);

  if (!theme) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-32 lg:pt-36 container mx-auto py-16">
          <h1 className="font-display text-2xl font-semibold mb-4">Theme not found</h1>
          <Link to="/" className="text-primary text-sm font-semibold inline-flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> Back to home
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const Icon = theme.icon;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 lg:pt-36">
        <section className="container mx-auto py-8 md:py-10">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary text-xs font-semibold mb-5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Decarbonisation Intelligence Unit
          </Link>

          <div className="flex items-start gap-4 mb-8 max-w-3xl">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <Icon className="w-6 h-6 text-primary" strokeWidth={1.75} />
            </div>
            <div>
              <span className="text-primary text-xs font-semibold tracking-wider uppercase">
                Resource Library
              </span>
              <h1 className="font-display text-2xl md:text-3xl font-semibold text-foreground mt-1 leading-tight">
                {theme.title}
              </h1>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{theme.desc}</p>
            </div>
          </div>

          <div className="mb-4 flex items-baseline justify-between">
            <h2 className="font-display text-lg font-semibold text-foreground">
              Downloadable resources
            </h2>
            <span className="text-muted-foreground text-xs">{theme.resources.length} documents</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {theme.resources.map((r) => {
              const RIcon = r.icon;
              return (
                <a
                  key={r.filename}
                  href={`/resources/${theme.slug}/${r.filename}`}
                  download
                  className="group bg-card border border-border rounded-lg p-4 hover:border-primary/30 hover:shadow-lift transition-all duration-200 flex gap-3"
                >
                  <div className="w-10 h-10 rounded-md bg-primary/8 flex items-center justify-center shrink-0 group-hover:bg-primary/12 transition-colors">
                    <RIcon className="w-5 h-5 text-primary" strokeWidth={1.75} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-foreground text-sm font-semibold leading-snug">
                        {r.title}
                      </h3>
                      <Download className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0 mt-0.5" />
                    </div>
                    <p className="text-muted-foreground text-xs leading-relaxed mt-1">{r.desc}</p>
                    <span className="text-[11px] text-muted-foreground mt-2 inline-block uppercase tracking-wider">
                      PDF · {r.filename}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>

          <p className="text-muted-foreground text-xs mt-6 max-w-2xl">
            Note: Resource PDFs are being finalised. If a download is unavailable, please reach out via
            the Partner With Us section and we will share the latest version directly.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ThemeResources;
