import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isHiddenOnScroll, setIsHiddenOnScroll] = useState(false);
  const lastScrollY = useRef(0);
  const logoControls = useAnimation();
  const lastHiddenRef = useRef(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 50);
      const isScrollingDown = currentY > lastScrollY.current;
      setIsHiddenOnScroll(isScrollingDown && currentY > 120);
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Run a one-time logo spin when the header pops back down (hidden -> shown)
  useEffect(() => {
    if (lastHiddenRef.current && !isHiddenOnScroll) {
      (async () => {
        try {
          await logoControls.start({ rotate: 360, transition: { duration: 0.6, ease: 'easeOut' } });
          await logoControls.start({ rotate: 0, transition: { duration: 0 } });
        } catch {}
      })();
    }
    lastHiddenRef.current = isHiddenOnScroll;
  }, [isHiddenOnScroll, logoControls]);

  // Ensure initial fade-in for the logo on mount
  useEffect(() => {
    (async () => {
      try {
        await logoControls.start({ opacity: 1, scale: 1, rotate: 0, transition: { duration: 0.3, ease: 'easeOut' } });
        await logoControls.start({ rotate: 360, transition: { duration: 0.6, ease: 'easeOut' } });
        await logoControls.start({ rotate: 0, transition: { duration: 0 } });
      } catch {}
    })();
  }, [logoControls]);

  // Auto-close mobile menu on any navigation (path/state change)
  useEffect(() => {
    setIsMenuOpen(false);
    setActiveDropdown(null);
  }, [location.key]);

  const navigate = useNavigate();
  const scrollToId = (id: string, attempts: number = 14) => {
    if (!id) id = 'home';
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 96; // account for fixed header height
      const rect = el.getBoundingClientRect();
      const targetTop = rect.top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
      return;
    }
    if (attempts <= 0) return;
    setTimeout(() => scrollToId(id, attempts - 1), 60);
  };
  const menuItems = [
    { label: 'Home', href: '#home' },
    { 
      label: 'About Us', 
      href: '#about'
    },
    {
      label: 'Services',
      href: '#services',
      submenu: [
        { label: 'IT Services', href: '#it-services' },
        { label: 'Product Engineering', href: '#product-engineering' },
        { label: 'AI/ML Solutions', href: '#ai-ml' },
        { label: 'Cloud & DevOps', href: '#cloud-devops' },
        { label: 'Cybersecurity', href: '#cybersecurity' },
        { label: 'Consulting', href: '#consulting' }
      ]
    },
    {
      label: 'Industries',
      href: '#industries',
      submenu: [
        { label: 'Healthcare', href: '#healthcare' },
        { label: 'Retail', href: '#retail' },
        { label: 'Fintech', href: '#fintech' },
        { label: 'Manufacturing', href: '#manufacturing' },
        { label: 'Education', href: '#education' }
      ]
    },
    { label: 'Solutions', href: '#solutions' },
    { label: 'Careers', href: '#careers' },
    { label: 'Insights', href: '#insights' },
    { label: 'Contact', href: '#contact' }
  ];

  const toggleDropdown = (label: string) => {
    setActiveDropdown(activeDropdown === label ? null : label);
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
      }`}
      initial={{ y: 0 }}
      animate={{ y: isHiddenOnScroll ? -96 : 0 }}
      transition={{ type: 'tween', duration: 0.25 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#home" className="flex items-center" onClick={(e) => { e.preventDefault(); navigate('/', { state: { scrollToTop: true } }); }}>
              {(() => {
                const [failed, setFailed] = React.useState(false);
                const logoSrc = (import.meta as any).env?.VITE_LOGO_URL || '/logo.PNG';
                return failed ? (
                  <div className="w-[54px] h-[54px] bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-lg">C</span>
                  </div>
                ) : (
                  <motion.img
                    src={logoSrc}
                    alt="Curiospry Technologies logo"
                    className="w-[54px] h-[54px] rounded-lg object-contain mr-3"
                    loading="eager"
                    decoding="async"
                    onError={() => setFailed(true)}
                    initial={{ opacity: 0, scale: 0.95, rotate: 0 }}
                    animate={logoControls}
                    whileHover={{ scale: 1.06, rotate: 2 }}
                    whileTap={{ scale: 0.95 }}
                  />
                );
              })()}
              <span className="text-xl font-bold text-gray-800">Curiospry Technologies</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-1">
            {menuItems.map((item) => (
              <div key={item.label} className="relative group">
                <a
                  href={item.href}
                  className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors duration-200"
                  onMouseEnter={() => item.submenu && setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                  onClick={(e) => {
                    e.preventDefault();
                    const hash = item.href.replace('#', '');
                    const path = hash === 'home' || hash === '' ? '/' : `/${hash}`;
                    navigate(path, { state: { scrollToTop: true } });
                  }}
                >
                  {item.label}
                  {item.submenu && <ChevronDown className="ml-1 w-4 h-4" />}
                </a>
                
                <AnimatePresence>
                  {item.submenu && activeDropdown === item.label && (
                    <motion.div
                      className="absolute top-full left-0 w-56 bg-white shadow-lg rounded-lg py-2 z-50"
                      onMouseEnter={() => setActiveDropdown(item.label)}
                      onMouseLeave={() => setActiveDropdown(null)}
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: 'easeOut' }}
                    >
                      {item.submenu.map((subItem, idx) => (
                        <motion.a
                          key={subItem.label}
                          href={subItem.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.18, delay: idx * 0.03 }}
                          onClick={(e) => {
                            e.preventDefault();
                            const hash = subItem.href.replace('#', '');
                            const serviceSlugs = ['it-services','product-engineering','ai-ml','ai-ml-solutions','cloud-devops','cloud-and-devops','cybersecurity','consulting'];
                            const industrySlugs = ['healthcare','retail','fintech','manufacturing','education','real-estate'];
                            const aboutSlugs = ['story','leadership','mission'];
                            const path = serviceSlugs.includes(hash)
                              ? `/services/${hash}`
                              : (industrySlugs.includes(hash)
                                ? `/industries/${hash}`
                                : (aboutSlugs.includes(hash) ? `/about#${hash}` : (hash === 'home' || hash === '' ? '/' : `/${hash}`)));
                            navigate(path, { state: { scrollToTop: true } });
                          }}
                        >
                          {subItem.label}
                        </motion.a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
            {menuItems.map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between">
                  <a
                    href={item.href}
                    className="block py-2 text-gray-700 hover:text-blue-600 transition-colors duration-200"
                    onClick={(e) => {
                      if (!item.submenu) {
                        e.preventDefault();
                        const hash = item.href.replace('#', '');
                        const path = hash === 'home' || hash === '' ? '/' : `/${hash}`;
                        // Close menu first to avoid overlay blocking initial scroll on mobile
                        setIsMenuOpen(false);
                        if ('requestAnimationFrame' in window) {
                          requestAnimationFrame(() => navigate(path, { state: { scrollToTop: true } }));
                        } else {
                          setTimeout(() => navigate(path, { state: { scrollToTop: true } }), 0);
                        }
                      }
                    }}
                  >
                    {item.label}
                  </a>
                  {item.submenu && (
                    <button
                      onClick={() => toggleDropdown(item.label)}
                      className="text-gray-500 hover:text-blue-600 transition-colors duration-200"
                    >
                      <ChevronDown className={`w-4 h-4 transform transition-transform duration-200 ${
                        activeDropdown === item.label ? 'rotate-180' : ''
                      }`} />
                    </button>
                  )}
                </div>
                
                {item.submenu && activeDropdown === item.label && (
                  <div className="ml-4 space-y-1">
                    {item.submenu.map((subItem) => (
                      <a
                        key={subItem.label}
                        href={subItem.href}
                        className="block py-2 text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200"
                        onClick={(e) => {
                          e.preventDefault();
                          const hash = subItem.href.replace('#', '');
                          const serviceSlugs = ['it-services','product-engineering','ai-ml','ai-ml-solutions','cloud-devops','cloud-and-devops','cybersecurity','consulting'];
                          const industrySlugs = ['healthcare','retail','fintech','manufacturing','education','real-estate'];
                          const aboutSlugs = ['story','leadership','mission'];
                          const path = serviceSlugs.includes(hash)
                            ? `/services/${hash}`
                            : (industrySlugs.includes(hash)
                              ? `/industries/${hash}`
                              : (aboutSlugs.includes(hash) ? `/about#${hash}` : (hash === 'home' || hash === '' ? '/' : `/${hash}`)));
                          // Close menu first for reliability on first tap
                          setIsMenuOpen(false);
                          if ('requestAnimationFrame' in window) {
                            requestAnimationFrame(() => navigate(path, { state: { scrollToTop: true } }));
                          } else {
                            setTimeout(() => navigate(path, { state: { scrollToTop: true } }), 0);
                          }
                        }}
                      >
                        {subItem.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.header>
  );
};

export default Header;