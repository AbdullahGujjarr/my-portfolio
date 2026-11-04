import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import AboutMeMain from "./components/aboutMeSection/AboutMeMain";
import ContactMeMain from "./components/contactMeSection/ContactMeMain";
import FooterMain from "./components/footer/FooterMain";
import HeroMain from "./components/heroSection/HeroMain";
import JourneyMain from "./components/journeySection/JourneyMain";
import NavbarMain from "./components/navbar/NavbarMain";
import ProjectsMain from "./components/projectsSection/ProjectsMain";
import SkillsMain from "./components/skillsSection/SkillsMain";
import SubHeroMain from "./components/subHeroSection/SubHeroMain";
import ParticleField from "./components/three/ParticleField";
import ScrollProgress from "./components/ui/ScrollProgress";
import { scrollToSection, startSmoothScroll } from "./lib/smoothScroll";

function App() {
  useEffect(() => {
    const stop = startSmoothScroll();
    const section = window.location.hash.slice(1);
    // Wait for fonts so the target position is final
    if (section) document.fonts.ready.then(() => scrollToSection(section));
    return stop;
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-onAccent"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <ParticleField />
      <div className="relative z-10">
        <NavbarMain />
        <main id="main" tabIndex={-1} className="outline-none">
          <HeroMain />
          <SubHeroMain />
          <AboutMeMain />
          <SkillsMain />
          <ProjectsMain />
          <JourneyMain />
          <ContactMeMain />
        </main>
        <FooterMain />
      </div>
    </MotionConfig>
  );
}

export default App;
