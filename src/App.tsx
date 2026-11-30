import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { CreativeGallery } from './components/CreativeGallery';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import { CursorGlow } from './components/ui/CursorGlow';
import { useCardSpotlight } from './hooks/useCardSpotlight';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { AccentProvider } from './lib/accent';
import { ALWAYS_ANIMATE } from './lib/motion';

export default function App() {
  useCardSpotlight();
  useSmoothScroll();
  useScrollReveal();

  return (
    <AccentProvider>
      <MotionConfig reducedMotion={ALWAYS_ANIMATE ? "never" : "user"}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <CursorGlow />
        <div className="page">
          <Navbar />
          <main id="main">
            <Hero />
            <About />
            <Services />
            <Skills />
            <Projects />
            <CreativeGallery />
            <Journey />
            <Contact />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </AccentProvider>
  );
}
