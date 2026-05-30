import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import InvestSection from "@/components/InvestSection/InvestSection";
import AISection from "@/components/AISection/AISection";
import VideoFeed from "@/components/VideoFeed/VideoFeed";
import MarketIntelligence from "@/components/MarketIntelligence/MarketIntelligence";
import TrustSection from "@/components/TrustSection/TrustSection";
import DashboardPreview from "@/components/DashboardPreview/DashboardPreview";
import Categories from "@/components/Categories/Categories";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <InvestSection />
      <AISection />
      <VideoFeed />
      <MarketIntelligence />
      <DashboardPreview />
      <TrustSection />
      <Categories />
      <Footer />
    </main>
  );
}
