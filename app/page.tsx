import { LandingNavbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { StatsSection } from "@/components/landing/StatsSection";
import { CTASection, LandingFooter } from "@/components/landing/CTASection";

export default function LandingPage() {
  return (
    <main className="bg-[#0A0F1E]">
      <LandingNavbar />
      <HeroSection />
      <FeaturesSection />
      <StatsSection />
      <CTASection />
      <LandingFooter />
    </main>
  );
}
