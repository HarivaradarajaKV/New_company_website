import React, { useState } from 'react';
import { 
  MapPin, 
  Users, 
  Heart,
  Coffee,
  Trophy,
  BookOpen,
  Search,
  Filter
} from 'lucide-react';

const Careers: React.FC = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const jobOpenings = [
    {
      title: 'Senior Full Stack Developer',
      department: 'Engineering',
      location: 'Noida',
      type: 'Full-time',
      experience: '4-6 years',
      skills: ['React', 'Node.js', 'Python', 'AWS'],
      description: 'Build scalable web applications and lead technical decisions for our product engineering team.'
    },
    {
      title: 'AI/ML Engineer',
      department: 'Data Science',
      location: 'Bangalore',
      type: 'Full-time',
      experience: '3-5 years',
      skills: ['Python', 'TensorFlow', 'PyTorch', 'MLOps'],
      description: 'Develop and deploy machine learning models to solve complex business problems.'
    },
    {
      title: 'DevOps Engineer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      experience: '2-4 years',
      skills: ['Docker', 'Kubernetes', 'AWS', 'Jenkins'],
      description: 'Design and implement CI/CD pipelines and cloud infrastructure solutions.'
    },
    {
      title: 'Cybersecurity Specialist',
      department: 'Security',
      location: 'Mumbai',
      type: 'Full-time',
      experience: '3-5 years',
      skills: ['Security Auditing', 'Penetration Testing', 'CISSP', 'Risk Assessment'],
      description: 'Protect our clients digital assets through comprehensive security assessments and implementations.'
    },
    {
      title: 'UI/UX Designer',
      department: 'Design',
      location: 'Noida',
      type: 'Full-time',
      experience: '2-4 years',
      skills: ['Figma', 'Adobe XD', 'User Research', 'Prototyping'],
      description: 'Create exceptional user experiences for our enterprise and consumer applications.'
    },
    {
      title: 'Business Analyst',
      department: 'Consulting',
      location: 'Delhi',
      type: 'Full-time',
      experience: '3-6 years',
      skills: ['Business Analysis', 'Process Mapping', 'Stakeholder Management', 'Requirements Gathering'],
      description: 'Bridge the gap between business requirements and technical solutions for client projects.'
    }
  ];

  const benefits = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Health & Wellness',
      description: 'Comprehensive health insurance, wellness programs, and mental health support'
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Learning & Development',
      description: 'Professional certifications, training programs, and conference attendance'
    },
    {
      icon: <Coffee className="w-8 h-8" />,
      title: 'Work-Life Balance',
      description: 'Flexible working hours, remote work options, and generous time off'
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: 'Recognition & Rewards',
      description: 'Performance bonuses, stock options, and employee recognition programs'
    }
  ];

  const departments = ['All', 'Engineering', 'Data Science', 'Security', 'Design', 'Consulting'];
  const locations = ['All', 'Noida', 'Bangalore', 'Mumbai', 'Delhi', 'Remote'];

  const filteredJobs = jobOpenings.filter(job => {
    const matchesDepartment = selectedDepartment === 'All' || job.department === selectedDepartment;
    const matchesLocation = selectedLocation === 'All' || job.location === selectedLocation;
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesDepartment && matchesLocation && matchesSearch;
  });

  return (
    <section id="careers" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Join Our Team</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Be part of a dynamic team that's shaping the future of technology. 
            We're looking for passionate individuals who want to make a difference.
          </p>
        </div>

        {/* Company Culture */}
        <div className="mb-16">
          <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 rounded-2xl p-8 md:p-12 text-white text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Why Choose Curiospry?</h3>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              We foster innovation, celebrate diversity, and provide opportunities for growth in a collaborative environment.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
              {[{
                Icon: Users, label: 'Team Members', value: '12+'
              },{
                Icon: MapPin, label: 'Office Locations', value: '1'
              },{
                Icon: BookOpen, label: 'Learning Hours/Year', value: '40+'
              }].map(({ Icon, label, value }) => (
                <div key={label} className="text-center flex flex-col items-center">
                  <Icon className="w-12 h-12 mb-3 text-blue-300" />
                  <div className="text-2xl font-bold leading-none">{value}</div>
                  <div className="text-blue-200 mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Employee Benefits</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center group hover:shadow-xl transition-shadow duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  {benefit.icon}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">{benefit.title}</h4>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Job Search and Filters */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">Open Positions</h3>
          
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="grid md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search jobs or skills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
              
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
              
              <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 flex items-center justify-center">
                <Filter className="w-5 h-5 mr-2" />
                Filter ({filteredJobs.length})
              </button>
            </div>
          </div>
        </div>

        {/* Job Listings */}
        <div className="space-y-6 mb-16">
          {filteredJobs.map((job, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-4 mb-4">
                    <h4 className="text-xl font-bold text-gray-900">{job.title}</h4>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">{job.department}</span>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{job.description}</p>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-semibold rounded-full border border-green-200">
                        Live Very Soon
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill, skillIndex) => (
                      <span 
                        key={skillIndex}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="mt-6 lg:mt-0 lg:ml-6">
                  <div className="px-6 py-3 bg-gray-100 text-gray-500 font-semibold rounded-lg text-center">
                    Coming Soon
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {filteredJobs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No positions match your current filters.</p>
              <button 
                onClick={() => {
                  setSelectedDepartment('All');
                  setSelectedLocation('All');
                  setSearchTerm('');
                }}
                className="mt-4 px-6 py-2 text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        {/* Application Process */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Application Process</h3>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: 1, title: 'Apply Online', description: 'Submit your application and resume through our portal' },
              { step: 2, title: 'Initial Screening', description: 'Our HR team reviews your application and conducts initial screening' },
              { step: 3, title: 'Technical Interview', description: 'Technical assessment and interviews with our engineering team' },
              { step: 4, title: 'Final Interview', description: 'Meet with leadership and receive your offer' }
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                  {process.step}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{process.title}</h4>
                <p className="text-gray-600 text-sm">{process.description}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <p className="text-gray-600">Don't see a role that fits? We're always looking for talented individuals.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Careers;