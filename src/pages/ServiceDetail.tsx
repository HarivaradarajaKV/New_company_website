import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

const SERVICES: Record<string, {
  title: string;
  description: string;
  features: string[];
  gradient: string;
  image: string;
}> = {
  'it-services': {
    title: 'IT Services',
    description: 'Comprehensive IT solutions including infrastructure management, system integration, and technical support.',
    features: ['System Integration', '24/7 Support', 'Infrastructure Management', 'Legacy Modernization'],
    gradient: 'from-blue-500 to-blue-600',
    image: 'https://images.pexels.com/photos/2881229/pexels-photo-2881229.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
  },
  'product-engineering': {
    title: 'Product Engineering',
    description: 'End-to-end product development from concept to deployment with agile methodologies and modern tech stacks.',
    features: ['Custom Development', 'Mobile Applications', 'Web Platforms', 'API Integration'],
    gradient: 'from-green-500 to-green-600',
    image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
  },
  'ai-ml': {
    title: 'AI/ML Solutions',
    description: 'Intelligent automation and machine learning solutions to unlock insights and drive business value.',
    features: ['Predictive Analytics', 'Process Automation', 'Computer Vision', 'NLP Solutions'],
    gradient: 'from-purple-500 to-purple-600',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
  },
  // alias for card slug
  'ai-ml-solutions': {
    title: 'AI/ML Solutions',
    description: 'Intelligent automation and machine learning solutions to unlock insights and drive business value.',
    features: ['Predictive Analytics', 'Process Automation', 'Computer Vision', 'NLP Solutions'],
    gradient: 'from-purple-500 to-purple-600',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
  },
  'cloud-devops': {
    title: 'Cloud & DevOps',
    description: 'Cloud migration, infrastructure automation, and DevOps practices for scalable and reliable systems.',
    features: ['Cloud Migration', 'CI/CD Pipelines', 'Container Orchestration', 'Infrastructure as Code'],
    gradient: 'from-cyan-500 to-cyan-600',
    image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
  },
  // alias for card slug
  'cloud-and-devops': {
    title: 'Cloud & DevOps',
    description: 'Cloud migration, infrastructure automation, and DevOps practices for scalable and reliable systems.',
    features: ['Cloud Migration', 'CI/CD Pipelines', 'Container Orchestration', 'Infrastructure as Code'],
    gradient: 'from-cyan-500 to-cyan-600',
    image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
  },
  'cybersecurity': {
    title: 'Cybersecurity',
    description: 'Comprehensive security solutions to protect your digital assets and ensure regulatory compliance.',
    features: ['Security Audits', 'Threat Detection', 'Compliance Management', 'Incident Response'],
    gradient: 'from-red-500 to-red-600',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
  },
  'consulting': {
    title: 'Consulting',
    description: 'Strategic technology consulting to align IT initiatives with business objectives and drive digital transformation.',
    features: ['Digital Strategy', 'Technology Assessment', 'Process Optimization', 'Change Management'],
    gradient: 'from-orange-500 to-orange-600',
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
  },
};

const ServiceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const data = slug ? SERVICES[slug] : undefined;

  // Ensure page loads at the top when navigating to a service page
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  if (!data) {
    return (
      <section className="section-padding">
        <div className="container-custom text-center">
          <h1 className="text-3xl font-bold mb-4">Service Not Found</h1>
          <p className="text-gray-600 mb-6">The service you are looking for does not exist.</p>
          <button className="btn-primary" onClick={() => navigate('/services')}>Back to Services</button>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative py-20">
        <div className="absolute inset-0">
          <img src={data.image} alt={data.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-blue-800/70 to-blue-700/70"></div>
        </div>
        <div className="relative container-custom text-white">
          <button className="inline-flex items-center mb-6 text-blue-100 hover:text-white transition" onClick={() => navigate('/services')}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Services
          </button>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{data.title}</h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl">{data.description}</p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left column: detailed content */}
            <div className="lg:col-span-2 space-y-10">
              {/* What we offer */}
              <section>
                <h2 className="text-2xl font-bold mb-4">What We Offer</h2>
                <ul className="space-y-3">
                  {data.features.map((f) => (
                    <li key={f} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-600 mr-2 mt-0.5" />
                      <span className="text-gray-700">{f}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Capabilities grid */}
              <section>
                <h2 className="text-2xl font-bold mb-4">Core Capabilities</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {["Discovery & Planning","Architecture Design","Implementation & QA","Deployment & Monitoring","Security & Compliance","Performance Optimization"].map((item) => (
                    <div key={item} className="p-4 rounded-lg border border-gray-200 hover:border-blue-200 hover:shadow-sm transition">
                      <div className="flex items-start">
                        <CheckCircle2 className="w-5 h-5 text-blue-600 mr-2 mt-0.5" />
                        <div>
                          <div className="font-semibold text-gray-900">{item}</div>
                          <div className="text-sm text-gray-600">Best-practice approach tailored to your goals.</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Process */}
              <section>
                <h2 className="text-2xl font-bold mb-4">Our Process</h2>
                <ol className="space-y-3 list-decimal list-inside text-gray-700">
                  <li><span className="font-semibold">Consultation:</span> Understand business objectives and constraints.</li>
                  <li><span className="font-semibold">Solution Design:</span> Propose architecture, tech stack, and delivery plan.</li>
                  <li><span className="font-semibold">Build & Validate:</span> Iterative development with frequent demos and QA.</li>
                  <li><span className="font-semibold">Launch & Scale:</span> Production rollout, monitoring, and optimization.</li>
                </ol>
              </section>

              {/* Benefits */}
              <section>
                <h2 className="text-2xl font-bold mb-4">Why Choose Curiospry</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {["Domain expertise","Transparent communication","Secure-by-design","Proven accelerators","Flexible engagement models","Global delivery"].map((b) => (
                    <div key={b} className="p-4 rounded-lg bg-gray-50 border border-gray-200">{b}</div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right column: sticky CTA card */}
            <div>
              <div className={`rounded-xl p-6 text-white bg-gradient-to-r ${data.gradient} sticky top-24`}> 
                <h3 className="text-xl font-semibold mb-2">Ready to get started?</h3>
                <p className="text-blue-50 mb-4">Talk to our experts to plan your next steps.</p>
                <button className="w-full bg-white text-blue-900 font-semibold rounded-lg py-2 hover:bg-blue-50 transition" onClick={() => navigate('/contact')}>
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;



