import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { Positioning } from "@/components/home/Positioning";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Metrics } from "@/components/home/Metrics";
import { ProofStory } from "@/components/home/ProofStory";
import { ProductExplorer } from "@/components/home/ProductExplorer";
import { TryTheLoop } from "@/components/home/TryTheLoop";
import { OperatingLoop } from "@/components/home/OperatingLoop";
import { HumanLoop } from "@/components/home/HumanLoop";
import { IndustryExplorer } from "@/components/home/IndustryExplorer";
import { SecurityStrip } from "@/components/home/SecurityStrip";
import { DemoTimeline } from "@/components/home/DemoTimeline";
import { FinalCta } from "@/components/home/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Positioning />
      <HowItWorks />
      <Metrics />
      <ProofStory />
      <ProductExplorer />
      <TryTheLoop />
      <OperatingLoop />
      <HumanLoop />
      <IndustryExplorer />
      <SecurityStrip />
      <DemoTimeline />
      <FinalCta />
    </>
  );
}
