import Navbar from "@/components/diu/Navbar";
import Breadcrumbs from "@/components/diu/Breadcrumbs";
import HeroSection from "@/components/diu/HeroSection";
import StickySectionNav from "@/components/diu/StickySectionNav";
import WhatWeDo from "@/components/diu/WhatWeDo";
import AtAGlance from "@/components/diu/AtAGlance";
import ToolsCalculators from "@/components/diu/ToolsCalculators";
import ExplainerVideos from "@/components/diu/ExplainerVideos";

import PartnerCTA from "@/components/diu/PartnerCTA";
import Footer from "@/components/diu/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 lg:pt-36">
        <Breadcrumbs />
        <HeroSection />
        {/* Wrapper that the sticky nav lives within — covers all scroll-target sections */}
        <div className="relative">
          <StickySectionNav />
          <WhatWeDo />
          <AtAGlance />
          <ToolsCalculators />
          <ExplainerVideos />
          <PartnerCTA />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
