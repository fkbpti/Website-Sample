import { useCallback, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PageLoader } from './components/PageLoader';
import { Portfolio } from './components/Portfolio';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { WhyChooseUs } from './components/WhyChooseUs';

export default function App() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');
  const [prefillNote, setPrefillNote] = useState('');

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceTitle: string) => {
      setPreselectedService(serviceTitle);
      setPrefillNote('');
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  const handleStartSimilar = useCallback(
    (serviceLabel: string, projectTitle: string) => {
      setPreselectedService(serviceLabel);
      setPrefillNote(
        `I would like to discuss a ${serviceLabel} project inspired by "${projectTitle}".`
      );
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-[#050507] text-[#F4F5F8] selection:bg-[#7C3AED]/40 selection:text-white">
      {!loaderDone && <PageLoader onComplete={handleLoaderComplete} />}

      <Navbar onNavigateContact={() => scrollToSection('contact')} />

      <main>
        <Hero
          onExploreProjects={() => scrollToSection('portfolio')}
          onContactUs={() => scrollToSection('contact')}
        />
        <About onContactUs={() => scrollToSection('contact')} />
        <Services onSelectService={handleSelectService} />
        <Portfolio onStartSimilar={handleStartSimilar} />
        <WhyChooseUs />
        <Testimonials />
        <Contact preselectedService={preselectedService} prefillNote={prefillNote} />
      </main>

      <Footer onSelectService={handleSelectService} />
    </div>
  );
}
