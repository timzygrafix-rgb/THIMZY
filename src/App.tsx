
import { useCallback, useState } from "react";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import LogoIntro from "./components/animations/LogoIntro";
import HeroSection from "./sections/HeroSection";
import AboutMeSection from "./sections/AboutMeSection";
import ExperienceSkillsSection from "./sections/ExperienceSkillsSection";
import PortfolioGallerySection from "./sections/PortfolioGallerySection";
import WorkTogetherSection from "./sections/WorkTogetherSection";
import ConnectWithThimzySection from "./sections/ConnectWithThimzySection";
import "./App.css";

function App() {
  const [introComplete, setIntroComplete] = useState(false);

  useSmoothScroll();

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  return (
    <main className="portfolio">
      {introComplete ? (
        <>
          <HeroSection />
          <AboutMeSection />
          <ExperienceSkillsSection />
          <PortfolioGallerySection />
          <WorkTogetherSection />
          <ConnectWithThimzySection />
        </>
      ) : (
        <LogoIntro onComplete={handleIntroComplete} />
      )}
    </main>
  );
}

export default App;
