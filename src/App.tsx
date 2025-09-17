import React, { useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Industries from './components/Industries';
import Solutions from './components/Solutions';
import Careers from './components/Careers';
import Insights from './components/Insights';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Ticker from './components/Ticker';
import { useLocation, useNavigate } from 'react-router-dom';

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const isScrollUpdatingRef = useRef(false);
  const hasInitializedRef = useRef(false);
  const targetSectionRef = useRef<string | null>(null);
  const scrollPositionsRef = useRef<Record<string, number>>({});
  const [activeSection, setActiveSection] = useState<string>('home');

  function scrollToSectionWithRetry(targetId: string, attempts: number = 12) {
    if (attempts <= 0) return;
    const el = document.getElementById(targetId);
    if (el) {
      // Jump instantly with no smooth scroll when navigating directly
      el.scrollIntoView({ behavior: 'auto', block: 'start' });
    } else {
      // Wait a bit for the section to mount, then retry
      setTimeout(() => scrollToSectionWithRetry(targetId, attempts - 1), 50);
    }
  }

  useEffect(() => {
    // Store current scroll position before navigation
    const currentPath = location.pathname;
    if (hasInitializedRef.current) {
      scrollPositionsRef.current[activeSection] = window.scrollY;
    }

    // Map pathname to section id
    const path = location.pathname;
    const map: Record<string, string> = {
      '/': 'home',
      '/home': 'home',
      '/about': 'about',
      '/services': 'services',
      '/industries': 'industries',
      '/solutions': 'solutions',
      '/careers': 'careers',
      '/insights': 'insights',
      '/contact': 'contact',
    };
    let sectionId = map[path];
    // Support deep anchors within about page like /about#story
    if (!sectionId && path === '/about' && typeof window !== 'undefined' && window.location.hash) {
      sectionId = window.location.hash.replace('#', '');
    }
    if (sectionId) {
      if (isScrollUpdatingRef.current) {
        // Location change came from scroll spy; don't re-scroll
        isScrollUpdatingRef.current = false;
      } else {
        if (sectionId === 'home' && path === '/') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          // Check if we have a stored scroll position for this section
          const storedPosition = scrollPositionsRef.current[sectionId];
          if (storedPosition !== undefined) {
            // Restore the stored scroll position
            window.scrollTo({ top: storedPosition, behavior: 'auto' });
          } else {
            // Suppress scroll spy changes until we land on the target section
            targetSectionRef.current = sectionId;
            scrollToSectionWithRetry(sectionId);
          }
        }
      }
    }
    // Mark initial navigation handled so scroll spy can start updating
    hasInitializedRef.current = true;
  }, [location, activeSection]);

  // Scroll spy: update route as user scrolls
  useEffect(() => {
    const sections = [
      { id: 'home', path: '/' },
      { id: 'about', path: '/about' },
      { id: 'services', path: '/services' },
      { id: 'industries', path: '/industries' },
      { id: 'solutions', path: '/solutions' },
      { id: 'careers', path: '/careers' },
      { id: 'insights', path: '/insights' },
      { id: 'contact', path: '/contact' },
    ];

    const observers: IntersectionObserver[] = [];

    let rafId: number | null = null;
    const handleIntersect: IntersectionObserverCallback = (entries) => {
      // Avoid overriding explicit navigations until initial path handling is done
      if (!hasInitializedRef.current) return;
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0))[0];
      if (!visible) return;
      const id = (visible.target as HTMLElement).id;
      if (!id || id === activeSection) return;
      // If we're aiming for a specific section, ignore updates until that section is visible
      if (targetSectionRef.current && id !== targetSectionRef.current) return;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setActiveSection(id);
        const match = sections.find((s) => s.id === id);
        if (match) {
          isScrollUpdatingRef.current = true;
          navigate(match.path, { replace: true });
        }
        // Clear the target lock once we've arrived
        if (targetSectionRef.current === id) {
          targetSectionRef.current = null;
        }
      });
    };

    const options: IntersectionObserverInit = {
      root: null,
      rootMargin: '-45% 0px -45% 0px',
      threshold: [0, 0.25, 0.5, 0.75, 1],
    };

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) {
        const obs = new IntersectionObserver(handleIntersect, options);
        obs.observe(el);
        observers.push(obs);
      }
    });

    return () => {
      observers.forEach((o) => o.disconnect());
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [navigate, activeSection]);
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Industries />
        <Solutions />
        <Careers />
        <Insights />
        <Ticker items={[
          'Automated, Smarter Drug Discovery Process for US Biotech Company',
          'Adaptive Manufacturing: Global Report',
          'Store of the Future: Retail Research',
          'GenAI Consulting: Emerging Leader 2025',
          'Case Study: Secure, Scalable AWS Environment'
        ]} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;