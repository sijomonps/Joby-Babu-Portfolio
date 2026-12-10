import { AcademicBackground } from "@/components/AcademicBackground";
import { CommunityWork } from "@/components/CommunityWork";
import { Hero } from "@/components/Hero";
import { PageMotion } from "@/components/PageMotion";
import { PortfolioIndex } from "@/components/PortfolioIndex";
import { SelectedResearch } from "@/components/SelectedResearch";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Teaching } from "@/components/Teaching";

export default function Home() {
  return (
    <>
      <PageMotion />
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <PortfolioIndex />
        <SelectedResearch />
        <Teaching />
        <CommunityWork />
        <AcademicBackground />
      </main>
      <SiteFooter />
    </>
  );
}
