import React from 'react';
import { Target, Eye, Heart, Users, Award, Globe } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Innovation',
      description: 'Driving technological advancement through creative solutions and cutting-edge research.'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Integrity',
      description: 'Building trust through transparency, ethical practices, and honest communication.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Collaboration',
      description: 'Working together with clients and teams to achieve exceptional outcomes.'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Excellence',
      description: 'Delivering superior quality in every project with attention to detail.'
    }
  ];

  const leadership = [
    {
      name: 'Srikanth C',
      position: 'Founder',
      image: '/Sikanth_edited.PNG',
      bio: 'Entrepreneur and full-stack technologist building high-scale platforms. Leads strategy, product vision, and engineering excellence across cloud, data, and AI initiatives. At Curiospry Technologies, he drives innovation and long-term growth, blending technical expertise with business leadership. With a focus on scalable solutions, he empowers teams to deliver impactful products that shape the future of digital transformation.'
    },
    {
      name: 'RanjithKumar C',
      position: 'CEO and Founder',
      image: '/Ranjith_edited.PNG',
      bio: 'Business leader focused on customer outcomes and growth. Drives go-to-market, partnerships, and delivery governance with a strong background in cloud modernization and enterprise programs. At Curiospry Technologies, he leads vision, strategy, and execution—building high-impact solutions and fostering strong client relationships. With expertise in leadership and innovation, he ensures market expansion, operational excellence, and long-term value creation, driving the company’s mission of delivering transformative digital solutions'
    },
    {
      name: 'Harivaradaraja K V',
      position: 'COO and Founder',
      image: '/Harivaradaraja_edited.PNG',
      bio: 'Operations and delivery specialist, orchestrating PMO, quality, and security to scale multi-team programs. A champion of agile ways of working, reliability, and continuous improvement, he leads operations, strategy, and innovation at Curiospry Technologies. With expertise in full-stack development and business leadership, he ensures seamless execution, client success, and sustainable growth—driving the company’s vision of delivering impactful and scalable digital solutions.'
    }
  ];

  

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Curiospry Technologies</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are a leading technology company committed to delivering innovative solutions 
            that transform businesses and drive digital excellence.
          </p>
        </div>

        {/* Company Introduction */}
        <div id="story" className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h3>
            <p className="text-lg text-gray-700 mb-6">
              Founded with a vision to bridge the gap between cutting-edge technology and business needs, 
              Curiospry Technologies has evolved into a trusted partner for organizations worldwide.
            </p>
            <p className="text-lg text-gray-700 mb-8">
              Our expertise spans across IT services, product engineering, AI/ML solutions, cloud computing, 
              and cybersecurity. We combine technical excellence with deep industry knowledge to deliver 
              transformative solutions that drive growth and innovation.
            </p>
            <div className="flex items-center space-x-8">
              <div className="text-center">
                <Globe className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-900">Global Presence</p>
              </div>
              <div className="text-center">
                <Award className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-900">Industry Awards</p>
              </div>
              <div className="text-center">
                <Users className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-900">Expert Team</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop" 
              alt="Team collaboration" 
              className="w-full h-80 object-contain bg-gray-50 rounded-lg shadow-xl"
            />
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-blue-600 rounded-lg flex items-center justify-center">
              <Target className="w-12 h-12 text-white" />
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div id="mission" className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="flex items-center mb-4">
              <Target className="w-10 h-10 text-blue-600 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
            </div>
            <p className="text-gray-700 text-lg">
              To empower businesses through innovative technology solutions that drive efficiency, 
              growth, and competitive advantage in the digital era.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="flex items-center mb-4">
              <Eye className="w-10 h-10 text-blue-600 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
            </div>
            <p className="text-gray-700 text-lg">
              To be the global leader in digital transformation, setting industry standards 
              for innovation, quality, and client success.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Core Values</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  {value.icon}
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h4>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership */}
        <div id="leadership">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Leadership Team</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {leadership.map((leader, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                <div className="relative overflow-hidden bg-gray-50">
                  <img 
                    src={leader.image} 
                    alt={leader.name}
                    className="w-full h-72 object-contain p-2"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      const img = e.currentTarget as HTMLImageElement;
                      img.onerror = null;
                      img.src = 'https://picsum.photos/600/400?blur=1';
                    }}
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-1">{leader.name}</h4>
                    <p className="text-blue-600 font-medium mb-3">{leader.position}</p>
                    <p className="text-gray-600 text-sm">{leader.bio}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        
      </div>
    </section>
  );
};

export default About;