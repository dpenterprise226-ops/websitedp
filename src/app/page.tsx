import { HeroSection } from "@/components/home/HeroSection";
import { IntroSection } from "@/components/home/IntroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { PixnubyShowcase } from "@/components/home/PixnubyShowcase";
import { PhilosophyPinned } from "@/components/home/PhilosophyPinned";
import { StatsSection } from "@/components/home/StatsSection";
import { ProjectsAndClients } from "@/components/home/ProjectsAndClients";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <ServicesSection />
      <PixnubyShowcase />
      <PhilosophyPinned />
      <StatsSection />
      <ProjectsAndClients />
    </>
  );
}
