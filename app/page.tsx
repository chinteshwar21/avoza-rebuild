import dynamic from "next/dynamic";
import HeroSection from "../components/HeroSection";

const SelectedWorkSection = dynamic(() => import("../components/SelectedWorkSection"));
const WhatWeDoSection = dynamic(() => import("../components/WhatWeDoSection"));
const KineticProofStrip = dynamic(() => import("../components/KineticProofStrip"));
const ProcessHomeSection = dynamic(() => import("../components/ProcessHomeSection"));
const AboutStatsSection = dynamic(() => import("../components/AboutStatsSection"));
const TeamHomeSection = dynamic(() => import("../components/TeamHomeSection"));
const FaqSection = dynamic(() => import("../components/FaqSection"));
const ContactSection = dynamic(() => import("../components/ContactSection"));

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1}>
      <HeroSection />
      <SelectedWorkSection />
      <WhatWeDoSection />
      <KineticProofStrip />
      <ProcessHomeSection />
      <AboutStatsSection />
      <TeamHomeSection />
      <FaqSection />
      <ContactSection />
    </main>
  );
}
