import AmbientFieldCanvas from './components/AmbientFieldCanvas';
import FloatingDock from './components/FloatingDock';
import HeroStage from './components/HeroStage';
import KineticRibbon from './components/KineticRibbon';
import StorySection from './components/StorySection';
import ProjectsShowcase from './components/ProjectsShowcase';
import ArsenalSection from './components/ArsenalSection';
import CredentialsSection from './components/CredentialsSection';
import ContactFinale from './components/ContactFinale';

const App = () => {
  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      <AmbientFieldCanvas />
      <FloatingDock />
      <main className="relative z-10 w-full">
        <HeroStage />
        <KineticRibbon />
        <StorySection />
        <ProjectsShowcase />
        <ArsenalSection />
        <CredentialsSection />
        <ContactFinale />
      </main>
    </div>
  );
};

export default App;
