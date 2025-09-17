import React, { useRef } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { motion, useScroll, useTransform, useInView, animate } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const isStatsInView = useInView(statsRef, { once: true, amount: 0.4 });
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const orbY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
  const navigate = useNavigate();

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-transparent"></div>
        {/* Animated accent orbs */}
        <motion.div
          style={{ y: orbY }}
          aria-hidden
          className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-blue-500/30 blur-3xl"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [0.8, 1.05, 0.9, 1], opacity: 1, x: [0, 20, -10, 0], y: [0, -10, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          style={{ y: orbY }}
          aria-hidden
          className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-cyan-400/20 blur-3xl"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [1, 0.95, 1.05, 1], opacity: 1, x: [0, -15, 10, 0], y: [0, 12, -8, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* Content */}
      <div ref={containerRef} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-4xl">
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <span className="inline-block px-4 py-2 bg-blue-500/20 text-blue-100 text-sm font-medium rounded-full border border-blue-400/30">
              Leading Digital Transformation
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          >
            Empowering Businesses with
            <span className="block text-blue-300">Innovative Technology</span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
          >
            Curiospry Technologies delivers cutting-edge IT solutions, product engineering, 
            and digital transformation services to accelerate your business growth.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 mb-12"
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.12, delayChildren: 0.25 }
              }
            }}
          >
            <motion.button
              className="group px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              variants={{ hidden: { y: 20, opacity: 0 }, show: { y: 0, opacity: 1 } }}
              onClick={() => navigate('/services')}
            >
              <span className="flex items-center justify-center">
                Discover Our Services
                <ArrowRight className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </motion.button>
            
            <motion.button
              className="group px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300"
              variants={{ hidden: { y: 20, opacity: 0 }, show: { y: 0, opacity: 1 } }}
              onClick={() => navigate('/about')}
            >
              <span className="flex items-center justify-center">
                <Play className="mr-2 w-5 h-5" />
                Watch Our Story
              </span>
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            ref={statsRef}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
          >
            {[
              { value: 10, suffix: '+', label: 'Projects Delivered' },
              { value: 10, suffix: '+', label: 'Happy Clients' },
              { value: 1, suffix: '+', label: 'Years Experience' },
              { value: 24, suffix: '/7', label: 'Support' }
            ].map((stat, index) => (
              <motion.div key={index} className="text-center" variants={{ hidden: { y: 20, opacity: 0 }, show: { y: 0, opacity: 1 } }}>
                <AnimatedCounter target={stat.value} suffix={stat.suffix} className="text-3xl font-bold text-white mb-2" />
                <div className="text-blue-200 text-sm font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        type="button"
        aria-label="Scroll to About section"
        onClick={() => {
          const el = document.getElementById('about');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            navigate('/about');
          } else {
            navigate('/about');
          }
        }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-bounce"></div>
        </div>
      </motion.button>
    </section>
  );
};

export default Hero;

type AnimatedCounterProps = {
  target: number;
  suffix?: string;
  className?: string;
};

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ target, suffix = '', className }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inViewRef = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(inViewRef, { once: true, amount: 0.8 });

  React.useEffect(() => {
    if (!ref.current || !isInView) return;
    const controls = animate(0, target, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.floor(v).toString();
      }
    });
    return () => controls.stop();
  }, [isInView, target]);

  return (
    <span className={className}>
      <span ref={(el) => { ref.current = el; inViewRef.current = el; }}>0</span>{suffix}
    </span>
  );
};