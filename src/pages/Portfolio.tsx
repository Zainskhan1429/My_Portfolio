import React, { useState, useEffect, Suspense } from 'react';
import Hero from '@/components/portfolio/Hero';
import About from '@/components/portfolio/About';
import Projects from '@/components/portfolio/Projects';
import Skills from '@/components/portfolio/Skills';
import Certifications from '@/components/portfolio/Certifications';
import Experience from '@/components/portfolio/Experience';
import Contact from '@/components/portfolio/Contact';
import Footer from '@/components/portfolio/Footer';
import Navbar from '@/components/portfolio/Navbar';
import ScrollProgress from '@/components/portfolio/ScrollProgress';
import LoadingScreen from '@/components/portfolio/LoadingScreen';
import KonamiCode from '@/components/portfolio/KonamiCode';

const Portfolio: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Console Easter Egg
    console.log(
      "%cMUDASSIR ALLADATKHAN\n%cDigital Depth Portfolio v1.0\n%cHey there! Checking the code? Let's connect!\n%chttps://github.com/mudassiralladatkhan",
      "color: #00F0FF; font-size: 24px; font-weight: bold; font-family: 'Orbitron', sans-serif;",
      "color: #39FF14; font-size: 14px; font-family: 'JetBrains Mono', monospace;",
      "color: #FF6B35; font-size: 12px;",
      "color: #9D4EDD; font-size: 10px;"
    );
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      {loading ? (
        <LoadingScreen onComplete={() => setLoading(false)} />
      ) : (
        <Suspense fallback={<div className="h-screen w-full bg-background flex items-center justify-center">Loading...</div>}>
          <Navbar />
          <ScrollProgress />
          <KonamiCode />
          
          <main className="relative z-10">
            <section id="hero">
              <Hero />
            </section>
            <section id="about">
              <About />
            </section>
            <section id="projects">
              <Projects />
            </section>
            <section id="skills">
              <Skills />
            </section>
            <section id="certifications">
              <Certifications />
            </section>
            <section id="experience">
              <Experience />
            </section>
            <section id="contact">
              <Contact />
            </section>
          </main>
          
          <Footer />
        </Suspense>
      )}
    </div>
  );
};

export default Portfolio;
