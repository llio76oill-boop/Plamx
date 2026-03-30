import { PalmXNavbar } from "@/components/PalmXNavbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustSection } from "@/components/TrustSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { GatewaySection } from "@/components/GatewaySection";
import { TradeSection } from "@/components/TradeSection";
import { FaqSection } from "@/components/FaqSection";
import { OkxFooter } from "@/components/OkxFooter";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <PalmXNavbar />
      <HeroSection />
      <TrustSection />
      <PortfolioSection />
      <GatewaySection />
      <TradeSection />
      <FaqSection />
      <OkxFooter />
    </main>
  );
}
