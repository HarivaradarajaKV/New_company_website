import React from 'react';
import { motion } from 'framer-motion';
import { 
  Heart, 
  ShoppingBag, 
  CreditCard, 
  Factory, 
  GraduationCap,
  Building,
  Truck,
  Home,
  ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Industries: React.FC = () => {
  const navigate = useNavigate();
  const industries = [
    {
      icon: <Heart className="w-10 h-10" />,
      title: 'Healthcare',
      description: 'Digital health solutions, telemedicine platforms, and healthcare management systems.',
      features: ['Electronic Health Records', 'Telemedicine', 'Medical IoT', 'Healthcare Analytics'],
      image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      caseStudy: 'Implemented AI-powered diagnostic tools reducing patient wait times by 40%'
    },
    {
      icon: <ShoppingBag className="w-10 h-10" />,
      title: 'Retail & E-commerce',
      description: 'Omnichannel retail solutions, inventory management, and customer experience platforms.',
      features: ['E-commerce Platforms', 'Inventory Management', 'Customer Analytics', 'Mobile Commerce'],
      image: 'https://images.pexels.com/photos/1005638/pexels-photo-1005638.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      caseStudy: 'Built scalable e-commerce platform handling 1M+ daily transactions'
    },
    {
      icon: <CreditCard className="w-10 h-10" />,
      title: 'Fintech',
      description: 'Secure financial applications, payment processing, and blockchain solutions.',
      features: ['Payment Gateways', 'Blockchain', 'Risk Management', 'Regulatory Compliance'],
      image: 'https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      caseStudy: 'Developed secure payment system processing $50M+ monthly transactions'
    },
    {
      icon: <Factory className="w-10 h-10" />,
      title: 'Manufacturing',
      description: 'Smart manufacturing solutions, IoT integration, and supply chain optimization.',
      features: ['Industry 4.0', 'IoT Integration', 'Supply Chain', 'Quality Control'],
      image: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      caseStudy: 'Implemented IoT solutions improving production efficiency by 35%'
    },
    {
      icon: <GraduationCap className="w-10 h-10" />,
      title: 'Education',
      description: 'Learning management systems, virtual classrooms, and educational technology.',
      features: ['LMS Platforms', 'Virtual Classrooms', 'Student Analytics', 'Mobile Learning'],
      image: 'https://images.pexels.com/photos/1181534/pexels-photo-1181534.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      caseStudy: 'Created online learning platform serving 100K+ students globally'
    },
    {
      icon: <Building className="w-10 h-10" />,
      title: 'Real Estate',
      description: 'Property management systems, virtual tours, and real estate analytics.',
      features: ['Property Management', 'Virtual Tours', 'CRM Systems', 'Market Analytics'],
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      caseStudy: 'Built comprehensive property management solution for 500+ properties'
    }
  ];

  return (
    <section id="industries" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Industries We Serve</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our deep industry expertise enables us to deliver tailored solutions that address 
            specific challenges and drive measurable outcomes across diverse sectors.
          </p>
        </motion.div>

        {/* Industries Grid */}
        <motion.div
          className="grid lg:grid-cols-2 gap-8 mb-16"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.12 } }
          }}
        >
          {industries.map((industry, index) => (
            <motion.div 
              key={index} 
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
              variants={{ hidden: { y: 24, opacity: 0 }, show: { y: 0, opacity: 1 } }}
            >
              <div className="md:flex">
                <div className="md:w-1/3">
                  <img 
                    src={industry.image} 
                    alt={industry.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(e) => { const img = e.currentTarget as HTMLImageElement; img.onerror = null; img.src = 'https://picsum.photos/600/400?blur=1'; }}
                    className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="md:w-2/3 p-8">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mr-4 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      {industry.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{industry.title}</h3>
                  </div>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">{industry.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {industry.features.map((feature, featureIndex) => (
                      <span 
                        key={featureIndex}
                        className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full border border-blue-200"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Success Story:</p>
                    <p className="text-sm text-gray-600 italic">{industry.caseStudy}</p>
                  </div>
                  
                  <button className="group/btn flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-200" onClick={() => navigate(`/industries/${slugify(industry.title)}`)}>
                    View Case Studies
                    <ArrowRight className="ml-2 w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform duration-200" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Industries */}
        <motion.div
          className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 rounded-2xl p-8 md:p-12 text-white"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Expanding Horizons</h3>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              We continuously expand our expertise to serve emerging industries and adapt to evolving market needs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[Truck, Home, Building].map((Icon, idx) => (
              <motion.div key={idx} className="text-center group" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.4, delay: idx * 0.08 }}>
                <div className="w-16 h-16 bg-blue-500/30 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500 transition-colors duration-300">
                  <Icon className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-semibold mb-2">{idx === 0 ? 'Logistics & Transportation' : idx === 1 ? 'Hospitality' : 'Government'}</h4>
                <p className="text-blue-100">{idx === 0 ? 'Smart logistics solutions and fleet management systems' : idx === 1 ? 'Guest experience platforms and property management' : 'Digital governance and citizen services platforms'}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="px-8 py-3 bg-white text-blue-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200" onClick={() => navigate('/industry-needs')}>
              Discuss Your Industry Needs
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Industries;

function slugify(title: string): string {
  return title.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}