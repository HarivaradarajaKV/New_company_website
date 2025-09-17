import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Cpu, 
  Brain, 
  Shield, 
  Cloud, 
  Smartphone,
  BarChart3,
  Cog,
  Zap,
  ArrowRight
} from 'lucide-react';

const Solutions: React.FC = () => {
  const navigate = useNavigate();
  const solutions = [
    {
      icon: <Brain className="w-12 h-12" />,
      title: 'AI-Powered Analytics',
      description: 'Transform your data into actionable insights with our advanced AI and machine learning solutions.',
      features: ['Predictive Analytics', 'Real-time Processing', 'Custom ML Models', 'Automated Reporting'],
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      metrics: { accuracy: '95%', reduction: '60%', improvement: '3x' }
    },
    {
      icon: <Cloud className="w-12 h-12" />,
      title: 'Cloud-First Architecture',
      description: 'Scalable, secure, and cost-effective cloud solutions designed for modern enterprise needs.',
      features: ['Multi-Cloud Strategy', 'Auto-Scaling', 'Disaster Recovery', 'Cost Optimization'],
      image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      metrics: { uptime: '99.9%', savings: '40%', performance: '5x' }
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: 'Zero Trust Security',
      description: 'Comprehensive security framework protecting your digital assets with continuous verification.',
      features: ['Identity Management', 'Threat Detection', 'Compliance Automation', 'Risk Assessment'],
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      metrics: { threats: '99.8%', compliance: '100%', response: '10x' }
    }
  ];

  const platformSolutions = [
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: 'Digital Experience Platform',
      description: 'Unified customer experience across all touchpoints'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Business Intelligence Suite',
      description: 'Comprehensive analytics and reporting platform'
    },
    {
      icon: <Cog className="w-8 h-8" />,
      title: 'Process Automation Hub',
      description: 'Streamline operations with intelligent automation'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Integration Platform',
      description: 'Seamless connectivity between systems and applications'
    }
  ];

  return (
    <section id="solutions" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Technology Solutions</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Innovative solutions that combine cutting-edge technology with deep industry expertise 
            to drive digital transformation and business growth.
          </p>
        </div>

        {/* Main Solutions */}
        <div className="space-y-16 mb-20">
          {solutions.map((solution, index) => (
            <div 
              key={index} 
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl mb-4">
                    {solution.icon}
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">{solution.title}</h3>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">{solution.description}</p>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Features:</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {solution.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 flex-shrink-0"></div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {Object.entries(solution.metrics).map(([key, value], metricIndex) => (
                    <div key={metricIndex} className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600 mb-1">{value}</div>
                      <div className="text-sm text-gray-600 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                    </div>
                  ))}
                </div>

                <button onClick={() => navigate(`/solutions/${slugify(solution.title)}`)} className="group flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300">
                  Learn More
                  <ArrowRight className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>

              <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                <div className="relative">
                  <img 
                    src={solution.image} 
                    alt={solution.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(e) => { const img = e.currentTarget as HTMLImageElement; img.onerror = null; img.src = 'https://picsum.photos/1000/600?blur=1'; }}
                    className="rounded-2xl shadow-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Platform Solutions */}
        <div className="bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 rounded-3xl p-8 md:p-12 text-white">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Platform Solutions</h3>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Comprehensive platforms designed to accelerate digital transformation 
              and streamline business operations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {platformSolutions.map((platform, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-500 transition-colors duration-300">
                  {platform.icon}
                </div>
                <h4 className="text-xl font-semibold mb-3">{platform.title}</h4>
                <p className="text-blue-100">{platform.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button onClick={() => window.location.assign('/platforms')} className="px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200">
              Explore All Platforms
            </button>
          </div>
        </div>

        {/* Innovation Lab */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 md:p-12">
            <div className="max-w-3xl mx-auto">
              <Cpu className="w-16 h-16 text-blue-600 mx-auto mb-6" />
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Innovation Lab</h3>
              <p className="text-lg text-gray-700 mb-8">
                Our dedicated research and development team continuously explores emerging technologies 
                to create next-generation solutions. From IoT and blockchain to quantum computing, 
                we're building the future of technology today.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                {['IoT Solutions', 'Blockchain', 'AR/VR', 'Quantum Computing', '5G Applications', 'Edge Computing'].map((tech, index) => (
                  <span 
                    key={index}
                    className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 shadow-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200" onClick={() => navigate('/innovation-lab')}>
                Visit Innovation Lab
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;

function slugify(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}