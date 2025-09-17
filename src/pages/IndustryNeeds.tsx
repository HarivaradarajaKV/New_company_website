import React, { useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { CheckCircle2, ArrowRight, ArrowLeft, Building2, Headphones } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const IndustryNeeds: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const benefits = [
    'Domain-focused discovery workshop',
    'Roadmap with value-based prioritization',
    'Architecture and tooling recommendations',
    'Time & cost estimates to execution',
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative pt-28 pb-16 md:pt-24 md:pb-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
              alt="Industry consultation"
              className="w-full h-full object-cover opacity-20"
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={(e) => { const img = e.currentTarget as HTMLImageElement; img.onerror = null; img.src = 'https://picsum.photos/1600/900?blur=1'; }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-blue-800/70 to-blue-700/80"></div>
          </div>
          <div className="relative container-custom">
            <button onClick={() => navigate('/industries')} className="inline-flex items-center text-blue-100 hover:text-white mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Industries
            </button>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Discuss Your Industry Needs</h1>
                <p className="text-blue-100 max-w-3xl">Share your goals and constraints, and we'll translate them into an actionable plan tailored to your industry.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="section-padding">
          <div className="container-custom grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">What you’ll get</h2>
              <ul className="space-y-3">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 mr-2" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => navigate('/contact')} className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200">
                  Contact Us
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>
                <button onClick={() => navigate('/industries')} className="inline-flex items-center px-6 py-3 bg-white border border-gray-300 hover:bg-gray-50 text-gray-900 font-semibold rounded-lg transition-colors duration-200">
                  Back to Industries
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                <img 
                  src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop"
                  alt="Consultation"
                  className="w-full h-full object-cover rounded-full"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={(e) => { const img = e.currentTarget as HTMLImageElement; img.onerror = null; img.src = 'https://picsum.photos/400/400?blur=1'; }}
                />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Prefer talking to a specialist?</h2>
              <p className="text-gray-700 mb-5">Schedule a quick consultation with our industry experts to validate your approach and explore solution options.</p>
              <div className="flex items-center p-4 bg-white rounded-xl border border-gray-200">
                <div className="w-12 h-12 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center mr-3">
                  <Headphones className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-gray-900 font-medium">15-minute consultation</div>
                  <div className="text-gray-600 text-sm">No obligation — we'll listen first</div>
                </div>
              </div>
              <button onClick={() => navigate('/contact')} className="mt-4 inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200">
                Book Now
                <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default IndustryNeeds;


