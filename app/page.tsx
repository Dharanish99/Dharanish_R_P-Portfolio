import SiteShell from "@/components/layout/SiteShell";
import HeroSection from "@/components/sections/HeroSection";
import HeroToAboutTransition from "@/components/transitions/HeroToAboutTransition";
import AboutBlueprintSection from "@/components/sections/AboutBlueprintSection";
import AboutToSkillsTransition from "@/components/transitions/AboutToSkillsTransition";
import SkillsNeuralSection from "@/components/sections/SkillsNeuralSection";
import SkillsToProjectsTransition from "@/components/transitions/SkillsToProjectsTransition";
import ProjectsGalaxySection from "@/components/sections/ProjectsGalaxySection";
import HackathonWallSection from "@/components/sections/HackathonWallSection";
import ExperienceTunnelSection from "@/components/sections/ExperienceTunnelSection";
import EngineersLabSection from "@/components/sections/EngineersLabSection";
import FutureVisionSection from "@/components/sections/FutureVisionSection";
import ContactMissionControlSection from "@/components/sections/ContactMissionControlSection";

export default function Home() {
  return (
    <SiteShell>
      <HeroSection />
      <HeroToAboutTransition />
      <AboutBlueprintSection />
      <AboutToSkillsTransition />
      <SkillsNeuralSection />
      <SkillsToProjectsTransition />
      <ProjectsGalaxySection />
      <HackathonWallSection />
      <ExperienceTunnelSection />
      <EngineersLabSection />
      <FutureVisionSection />
      <ContactMissionControlSection />
    </SiteShell>
  );
}
