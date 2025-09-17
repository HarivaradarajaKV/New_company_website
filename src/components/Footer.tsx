import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Mail, 
  Phone, 
  MapPin,
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
  ArrowUp
} from 'lucide-react';

const Footer: React.FC = () => {
  const navigate = useNavigate();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const subscribeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (subscribeTimeoutRef.current) {
        window.clearTimeout(subscribeTimeoutRef.current);
      }
    };
  }, []);
  const scrollToTop = () => {
    navigate('/');
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const footerSections = [
    {
      title: 'Services',
      links: [
        { label: 'IT Services', href: '#it-services' },
        { label: 'Product Engineering', href: '#product-engineering' },
        { label: 'AI/ML Solutions', href: '#ai-ml' },
        { label: 'Cloud & DevOps', href: '#cloud-devops' },
        { label: 'Cybersecurity', href: '#cybersecurity' },
        { label: 'Consulting', href: '#consulting' }
      ]
    },
    {
      title: 'Industries',
      links: [
        { label: 'Healthcare', href: '#healthcare' },
        { label: 'Retail', href: '#retail' },
        { label: 'Fintech', href: '#fintech' },
        { label: 'Manufacturing', href: '#manufacturing' },
        { label: 'Education', href: '#education' },
        { label: 'Real Estate', href: '#real-estate' }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '#about' },
        { label: 'Leadership', href: '#leadership' },
        { label: 'Careers', href: '#careers' },
        { label: 'Insights', href: '#insights' },
        { label: 'Contact', href: '#contact' }
      ]
    }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center mb-6">
                {(() => {
                  const [failed, setFailed] = React.useState(false);
                  const logoSrc = (import.meta as any).env?.VITE_LOGO_URL || '/logo.PNG';
                  return failed ? (
                    <div className="w-[54px] h-[54px] bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-white font-bold text-lg">C</span>
                    </div>
                  ) : (
                    <img
                      src={logoSrc}
                      alt="Curiospry Technologies logo"
                      className="w-[54px] h-[54px] rounded-lg object-contain mr-3"
                      loading="lazy"
                      decoding="async"
                      onError={() => setFailed(true)}
                    />
                  );
                })()}
                <span className="text-xl font-bold">Curiospry Technologies</span>
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                Empowering businesses through innovative technology solutions and digital transformation. 
                Your trusted partner for cutting-edge IT services.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-blue-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">Site No, 31, Miniarasappa Layout, Silicon Town, Electronoc City, Bengaluru, Bengaluru-560100 Karnataka</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-blue-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">+91 7892979533</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-blue-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">contact@curiospry.com</span>
                </div>
              </div>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                {[
                  { icon: <Facebook className="w-5 h-5" />, href: 'https://www.facebook.com/profile.php?id=61570612536868', color: 'hover:bg-blue-600' },
                  // { icon: <Twitter className="w-5 h-5" />, href: '#', color: 'hover:bg-blue-400' },
                  { icon: <Linkedin className="w-5 h-5" />, href: 'https://www.linkedin.com/in/curiospry-technologies-327987354/', color: 'hover:bg-blue-700' },
                  { icon: <Instagram className="w-5 h-5" />, href: 'https://www.instagram.com/curio_spry_official', color: 'hover:bg-pink-600' },
                  { icon: <Youtube className="w-5 h-5" />, href: 'https://www.youtube.com/@CURIOSPRYTECHNOLOGIES', color: 'hover:bg-red-600' }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-300 ${social.color} transition-all duration-300 hover:text-white`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
            
            {/* Footer Links */}
            {footerSections.map((section, index) => (
              <div key={index}>
                <h3 className="text-lg font-semibold mb-6">{section.title}</h3>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a 
                        href={link.href}
                        className="text-gray-300 hover:text-blue-400 transition-colors duration-200 text-sm"
                        onClick={(e) => {
                          e.preventDefault();
                          const hash = link.href.replace('#', '');
                          if (section.title === 'Services') {
                            const serviceSlugs = ['it-services','product-engineering','ai-ml','ai-ml-solutions','cloud-devops','cloud-and-devops','cybersecurity','consulting'];
                            if (serviceSlugs.includes(hash)) {
                              navigate(`/services/${hash}`);
                              return;
                            }
                            navigate('/services');
                            return;
                          }
                          if (section.title === 'Industries') {
                            const industrySlugs = ['healthcare','retail','fintech','manufacturing','education','real-estate'];
                            if (industrySlugs.includes(hash)) {
                              navigate(`/industries/${hash}`);
                              return;
                            }
                            navigate('/industries');
                            return;
                          }
                          // Company
                          switch (link.label) {
                            case 'About Us':
                              navigate('/about');
                              return;
                            case 'Leadership':
                              navigate('/about#leadership');
                              return;
                            case 'Careers':
                              navigate('/careers');
                              return;
                            case 'Insights':
                              navigate('/insights');
                              return;
                            case 'Contact':
                              navigate('/contact');
                              return;
                            default:
                              // Fallback to top-level hash navigation within SPA
                              navigate(hash === 'home' || hash === '' ? '/' : `/${hash}`);
                          }
                        }}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        
        {/* Newsletter Section */}
        <div className="py-8 border-t border-gray-800">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-xl font-semibold mb-2">Stay Updated</h3>
              <p className="text-gray-300">Get the latest insights and updates about technology trends and solutions.</p>
            </div>
            {isSubscribed ? (
              <div className="rounded-lg bg-green-600/10 border border-green-700/40 text-green-200 px-4 py-3 text-center">
                Thank you for subscribing!
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 whitespace-nowrap"
                  onClick={() => {
                    const email = newsletterEmail.trim();
                    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
                    if (!valid) return;
                    setIsSubscribed(true);
                    setNewsletterEmail('');
                    if (subscribeTimeoutRef.current) window.clearTimeout(subscribeTimeoutRef.current);
                    subscribeTimeoutRef.current = window.setTimeout(() => {
                      setIsSubscribed(false);
                    }, 3000);
                  }}
                >
                  Subscribe
                </button>
              </div>
            )}
          </div>
        </div>
        
        {/* Bottom Footer */}
        <div className="py-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-300 text-sm mb-4 md:mb-0">
              © 2025 Curiospry Technologies Private Limited. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6">
              <a href="/privacy-policy" className="text-gray-300 hover:text-blue-400 text-sm transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="/terms-of-service" className="text-gray-300 hover:text-blue-400 text-sm transition-colors duration-200"
                 onClick={(e) => {
                   e.preventDefault();
                   navigate('/terms-of-service');
                 }}>
                Terms of Service
              </a>
              <button
                onClick={scrollToTop}
                className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center text-gray-300 hover:text-white transition-all duration-300"
                aria-label="Scroll to top"
              >
                <ArrowUp className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;