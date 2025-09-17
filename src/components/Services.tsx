import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  Cpu, 
  Cloud, 
  Shield, 
  BarChart3, 
  Smartphone,
  Database,
  Settings,
  ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Services: React.FC = () => {
  const navigate = useNavigate();
  const services = [
    {
      icon: <Code className="w-12 h-12" />,
      title: 'IT Services',
      description: 'Comprehensive IT solutions including infrastructure management, system integration, and technical support.',
      features: ['System Integration', '24/7 Support', 'Infrastructure Management', 'Legacy Modernization'],
      color: 'from-blue-500 to-blue-600',
      image: 'https://images.pexels.com/photos/2881229/pexels-photo-2881229.jpeg?w=1200&h=800&auto=compress&cs=tinysrgb&fit=crop'
    },
    {
      icon: <Smartphone className="w-12 h-12" />,
      title: 'Product Engineering',
      description: 'End-to-end product development from concept to deployment with agile methodologies and modern tech stacks.',
      features: ['Custom Development', 'Mobile Applications', 'Web Platforms', 'API Integration'],
      color: 'from-green-500 to-green-600',
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?w=1200&h=800&auto=compress&cs=tinysrgb&fit=crop'
    },
    {
      icon: <Cpu className="w-12 h-12" />,
      title: 'AI/ML Solutions',
      description: 'Intelligent automation and machine learning solutions to unlock insights and drive business value.',
      features: ['Predictive Analytics', 'Process Automation', 'Computer Vision', 'NLP Solutions'],
      color: 'from-purple-500 to-purple-600',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?w=1200&h=800&auto=compress&cs=tinysrgb&fit=crop'
    },
    {
      icon: <Cloud className="w-12 h-12" />,
      title: 'Cloud & DevOps',
      description: 'Cloud migration, infrastructure automation, and DevOps practices for scalable and reliable systems.',
      features: ['Cloud Migration', 'CI/CD Pipelines', 'Container Orchestration', 'Infrastructure as Code'],
      color: 'from-cyan-500 to-cyan-600',
      image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?w=1200&h=800&auto=compress&cs=tinysrgb&fit=crop'
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: 'Cybersecurity',
      description: 'Comprehensive security solutions to protect your digital assets and ensure regulatory compliance.',
      features: ['Security Audits', 'Threat Detection', 'Compliance Management', 'Incident Response'],
      color: 'from-red-500 to-red-600',
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?w=1200&h=800&auto=compress&cs=tinysrgb&fit=crop'
    },
    {
      icon: <BarChart3 className="w-12 h-12" />,
      title: 'Consulting',
      description: 'Strategic technology consulting to align IT initiatives with business objectives and drive digital transformation.',
      features: ['Digital Strategy', 'Technology Assessment', 'Process Optimization', 'Change Management'],
      color: 'from-orange-500 to-orange-600',
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?w=1200&h=800&auto=compress&cs=tinysrgb&fit=crop'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer comprehensive technology services designed to accelerate your digital transformation 
            and drive sustainable business growth.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8 mb-10 sm:mb-16"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.12 } }
          }}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden group"
              variants={{ hidden: { y: 24, opacity: 0 }, show: { y: 0, opacity: 1 } }}
            >
              <div className="relative h-36 sm:h-40">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={(e) => { const img = e.currentTarget as HTMLImageElement; img.onerror = null; img.src = 'https://picsum.photos/800/480?blur=1'; }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              </div>
              <div className={`h-2 bg-gradient-to-r ${service.color}`}></div>
              <div className="p-5 sm:p-8">
                <div className={`inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r ${service.color} text-white rounded-xl mb-5 sm:mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mb-2.5 sm:mb-4 break-words">{service.title}</h3>
                <p className="text-gray-600 mb-4 sm:mb-6 leading-relaxed break-words">{service.description}</p>
                
                <ul className="space-y-2 sm:space-y-3 mb-5 sm:mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-700 break-words">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <button className="group/btn flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-200" onClick={() => navigate(`/services/${slugify(service.title)}`)}>
                  Learn More 
                  <ArrowRight className="ml-2 w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Services Section */}
        <motion.div
          className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 md:p-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Custom Solutions</h3>
              <p className="text-lg text-gray-700 mb-6">
                Every business is unique. We create tailored solutions that perfectly align with your 
                specific requirements, industry needs, and growth objectives.
              </p>
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 shadow-sm">
                  Requirements Analysis
                </span>
                <span className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 shadow-sm">
                  Solution Design
                </span>
                <span className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 shadow-sm">
                  Implementation
                </span>
                <span className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 shadow-sm">
                  Ongoing Support
                </span>
              </div>
              <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200" onClick={() => navigate('/contact')}>
                Discuss Your Project
              </button>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=500&h=350&fit=crop" 
                alt="Custom solutions" 
                className="rounded-lg shadow-xl"
              />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full flex items-center justify-center">
                <Settings className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;

function slugify(title: string): string {
  return title.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}