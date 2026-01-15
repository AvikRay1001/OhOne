import Hero from "@/components/sections/Hero";
import SocialProof from "@/components/sections/SocialProof";
import WhyOOne from "@/components/sections/WhyOOne";
import FeatureBlocks from "@/components/sections/FeatureBlocks";
import AnalyticsPreview from "@/components/sections/AnalyticsPreview";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6eee3] dark:bg-black">
      <Hero />
      <SocialProof />
      <WhyOOne />
      <FeatureBlocks />
      <AnalyticsPreview />
      <FAQ />
      <FinalCTA />
    </main>
  );
}

