import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, 
  User, 
  ArrowRight, 
  TrendingUp,
  Lightbulb,
  FileText,
  Video,
  Bookmark
} from 'lucide-react';

const Insights: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const subscribeTimeoutRef = useRef<number | null>(null);
  const featuredSlides = [
    {
      title: 'The Future of AI in Enterprise: Trends and Predictions for 2025',
      excerpt: 'Explore how artificial intelligence is reshaping business operations and what leaders need to know to stay competitive in the evolving digital landscape.',
      author: 'Harivaradaraja K V',
      date: 'March 15, 2025',
      readTime: '8 min read',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
      category: 'AI & Machine Learning'
    },
    {
      title: 'Adaptive Manufacturing: Building Resilient, Flexible Operations',
      excerpt: 'How AI-powered manufacturing creates agility and sustainability across the value chain.',
      author: 'RanjithKumar C',
      date: 'March 11, 2025',
      readTime: '7 min read',
      image: 'https://images.pexels.com/photos/3735761/pexels-photo-3735761.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
      category: 'Manufacturing'
    },
    {
      title: 'Reimagining Retail Through the Store of the Future',
      excerpt: 'Discover how store intelligence optimizes operations and elevates customer experiences.',
      author: 'Harsha Sharma',
      date: 'March 8, 2025',
      readTime: '6 min read',
      image: 'https://images.pexels.com/photos/3962295/pexels-photo-3962295.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
      category: 'Retail'
    }
  ];

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPaused) return;
    timeoutRef.current && window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => {
      setActiveSlide((prev) => (prev + 1) % featuredSlides.length);
    }, 5000);
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, [activeSlide, isPaused]);

  useEffect(() => {
    return () => {
      if (subscribeTimeoutRef.current) {
        window.clearTimeout(subscribeTimeoutRef.current);
      }
    };
  }, []);

  const articles = [
    {
      title: 'Cloud Migration Strategies: A Complete Guide for Enterprises',
      excerpt: 'Learn best practices for migrating enterprise applications to the cloud while minimizing risks and maximizing benefits.',
      author: 'Harivaradaraja K V',
      date: 'March 12, 2025',
      readTime: '6 min read',
      image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      category: 'Cloud Computing',
      type: 'article'
    },
    {
      title: 'Cybersecurity Trends: Protecting Your Digital Assets in 2025',
      excerpt: 'Understanding the evolving threat landscape and implementing robust security measures for modern businesses.',
      author: 'RanjithKumar C',
      date: 'March 10, 2025',
      readTime: '5 min read',
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      category: 'Cybersecurity',
      type: 'article'
    },
    {
      title: 'DevOps Best Practices: Building Efficient CI/CD Pipelines',
      excerpt: 'Streamline your development process with proven DevOps methodologies and automation tools.',
      author: 'Prashanth H V',
      date: 'March 8, 2025',
      readTime: '7 min read',
      image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      category: 'DevOps',
      type: 'guide'
    },
    {
      title: 'Digital Transformation Success Stories from Healthcare Industry',
      excerpt: 'How leading healthcare organizations leveraged technology to improve patient outcomes and operational efficiency.',
      author: 'Pramodgouda N B',
      date: 'March 5, 2025',
      readTime: '10 min read',
      image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      category: 'Case Study',
      type: 'case-study'
    },
    {
      title: 'Web Development Trends 2025: What Developers Need to Know',
      excerpt: 'Stay ahead of the curve with the latest web development technologies, frameworks, and best practices.',
      author: 'Harsha Sharma',
      date: 'March 3, 2025',
      readTime: '6 min read',
      image: 'https://images.pexels.com/photos/1181472/pexels-photo-1181472.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      category: 'Web Development',
      type: 'trends'
    },
    {
      title: 'API Security: Best Practices for Modern Applications',
      excerpt: 'Comprehensive guide to securing APIs and protecting your applications from common vulnerabilities.',
      author: 'Harivaradaraja K V',
      date: 'February 28, 2025',
      readTime: '8 min read',
      image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      category: 'API Security',
      type: 'guide'
    }
  ];

  const categories = [
    'All', 'AI & Machine Learning', 'Cloud Computing', 'Cybersecurity', 
    'DevOps', 'Web Development', 'Case Study'
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="w-4 h-4" />;
      case 'guide': return <FileText className="w-4 h-4" />;
      case 'case-study': return <TrendingUp className="w-4 h-4" />;
      case 'trends': return <Lightbulb className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video': return 'bg-red-100 text-red-700';
      case 'guide': return 'bg-blue-100 text-blue-700';
      case 'case-study': return 'bg-green-100 text-green-700';
      case 'trends': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>, w = 1200, h = 800) => {
    const img = e.currentTarget as HTMLImageElement;
    img.onerror = null;
    img.src = `https://picsum.photos/${w}/${h}?blur=1`;
  };

  return (
    <section id="insights" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Insights & Research</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay ahead with our latest insights on technology trends, industry best practices, 
            and innovative solutions that drive business success.
          </p>
        </motion.div>

        {/* Featured Carousel */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/5"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={activeSlide}
                className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <div className="grid lg:grid-cols-2">
                  <div className="p-8 lg:p-12 text-white relative z-10">
                    <div className="mb-4">
                      <span className="inline-flex items-center px-3 py-1 bg-blue-500/30 text-blue-100 text-sm font-medium rounded-full border border-blue-400/30">
                        <Bookmark className="w-4 h-4 mr-2" />
                        Featured
                      </span>
                    </div>
                    <motion.h3
                      className="text-3xl lg:text-4xl font-bold mb-4 leading-tight"
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.35 }}
                    >
                      {featuredSlides[activeSlide].title}
                    </motion.h3>
                    <motion.p
                      className="text-xl text-blue-100 mb-6 leading-relaxed"
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.4, delay: 0.05 }}
                    >
                      {featuredSlides[activeSlide].excerpt}
                    </motion.p>
                    <div className="flex items-center mb-8 space-x-6">
                      <div className="flex items-center">
                        <User className="w-5 h-5 mr-2" />
                        <span>{featuredSlides[activeSlide].author}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-5 h-5 mr-2" />
                        <span>{featuredSlides[activeSlide].date}</span>
                      </div>
                      <span className="px-2 py-1 bg-blue-500/20 text-blue-100 text-sm rounded">
                        {featuredSlides[activeSlide].readTime}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label="Previous slide"
                          className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition shadow"
                          onClick={() => setActiveSlide((activeSlide - 1 + featuredSlides.length) % featuredSlides.length)}
                        >
                          <span className="sr-only">Previous</span>
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><polyline points="15 18 9 12 15 6"></polyline></svg>
                        </button>
                        <button
                          type="button"
                          aria-label="Next slide"
                          className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition shadow"
                          onClick={() => setActiveSlide((activeSlide + 1) % featuredSlides.length)}
                        >
                          <span className="sr-only">Next</span>
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><polyline points="9 18 15 12 9 6"></polyline></svg>
                        </button>
                      </div>
                      <Link to={`/insights/${slugify(featuredSlides[activeSlide].title)}`} className="group inline-flex items-center px-6 py-3 bg-white text-blue-900 font-semibold rounded-lg hover:bg-blue-50 transition-colors duration-200">
                        Read Full Article
                        <ArrowRight className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-200" />
                      </Link>
                    </div>
                  </div>
                  <motion.div className="relative pointer-events-none" whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
                    <img
                      src={featuredSlides[activeSlide].image}
                      alt={featuredSlides[activeSlide].title}
                      className="w-full h-full object-cover"
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={(e) => handleImgError(e, 1200, 800)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Carousel controls moved inline above; keep dots under preview for small screens only if desired */}
          </div>
        </motion.div>

        {/* Category Filter */}
        <motion.div className="mb-12" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, idx) => (
              <motion.button
                key={category}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-full hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300 transition-colors duration-200 shadow-sm"
                initial={{ y: 16, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Articles Grid */}
        <motion.div
          className="grid lg:grid-cols-3 gap-8 mb-16"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
        >
          {articles.map((article, index) => (
            <motion.article
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden group transition-all duration-300 transform"
              variants={{ hidden: { y: 24, opacity: 0 }, show: { y: 0, opacity: 1 } }}
              whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.12)' }}
              whileTap={{ scale: 0.995 }}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={(e) => handleImgError(e, 800, 480)}
                />
                <div className="absolute top-4 left-4 flex items-center space-x-2">
                  <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded ${getTypeColor(article.type)}`}>
                    {getTypeIcon(article.type)}
                    <span className="ml-1 capitalize">{article.type.replace('-', ' ')}</span>
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="mb-3">
                  <span className="text-xs font-medium text-blue-600 uppercase tracking-wide">
                    {article.category}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                  <Link to={`/insights/${slugify(article.title)}`} className="text-left block hover:text-blue-600">
                    {article.title}
                  </Link>
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {article.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      <span>{article.author}</span>
                    </div>
                    <span className="text-gray-300">•</span>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span>{article.date}</span>
                    </div>
                  </div>
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                    {article.readTime}
                  </span>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <Link to={`/insights/${slugify(article.title)}`} className="group inline-flex items-center text-blue-600 font-medium hover:text-blue-700 transition-colors duration-200">
                    Read More
                    <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }}>
          <h3 className="text-3xl font-bold text-gray-900 mb-4">Stay Informed</h3>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Get the latest insights, trends, and best practices delivered directly to your inbox. 
            Join thousands of tech professionals who trust our content.
          </p>
          
          <div className="max-w-md mx-auto">
            {isSubscribed ? (
              <div className="rounded-lg bg-green-600/10 border border-green-700/40 text-green-800 px-4 py-3">
                Thank you for subscribing!
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                    subscribeTimeoutRef.current = window.setTimeout(() => setIsSubscribed(false), 3000);
                  }}
                >
                  Subscribe Now
                </button>
              </div>
            )}
            <p className="text-sm text-gray-600 mt-3">
              No spam, unsubscribe at any time. We respect your privacy.
            </p>
          </div>
        </motion.div>

        
      </div>
    </section>
  );
};

export default Insights;

function slugify(title: string): string {
  return title.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}