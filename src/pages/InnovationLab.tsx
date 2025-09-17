import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FlaskConical, Cpu, Sparkles, Rocket, PlayCircle, Microscope, Shield, Cloud, Code, ArrowRight, ChevronRight, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

type TabKey = 'overview' | 'research' | 'demos' | 'roadmap';

const researchAreas = [
  { icon: <Cpu className="w-6 h-6" />, title: 'Applied AI/ML', points: ['Copilots & RAG', 'Vision & NLP', 'MLOps at scale'] },
  { icon: <Cloud className="w-6 h-6" />, title: 'Cloud Platforms', points: ['Kubernetes platforms', 'Serverless', 'Observability & FinOps'] },
  { icon: <Shield className="w-6 h-6" />, title: 'Security', points: ['Zero Trust', 'Threat detection', 'Secure SDLC / DevSecOps'] },
  { icon: <Code className="w-6 h-6" />, title: 'Engineering', points: ['DX tooling', 'CI/CD & GitOps', 'Edge & Web performance'] },
];

const demoCards = [
  {
    title: 'Retail Store Intelligence',
    thumb: 'https://images.pexels.com/photos/3962295/pexels-photo-3962295.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
    desc: 'Computer vision for shelf analytics and queue detection with real-time alerts.',
  },
  {
    title: 'Predictive Maintenance',
    thumb: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
    desc: 'Telemetry ingestion and anomaly detection to reduce downtime.',
  },
  {
    title: 'GenAI Knowledge Assistant',
    thumb: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&fit=crop',
    desc: 'RAG-based assistant over enterprise documents with guardrails.',
  },
];

const timeline = [
  { q: 'Q1', year: 2025, items: ['RAG baseline kits', 'Vision demo v1', 'GitOps accelerators'] },
  { q: 'Q2', year: 2025, items: ['Agentic workflows', 'Observability packs', 'Security scorecards'] },
  { q: 'Q3', year: 2025, items: ['Edge inferencing', 'Retail PoC program', 'MLOps blueprints'] },
  { q: 'Q4', year: 2025, items: ['Platform hardening', 'Multi-cloud reference arch', 'Partner showcase'] },
];

const faqs = [
  { q: 'What is the Innovation Lab?', a: 'A hands-on space where we prototype, validate, and demonstrate emerging tech solutions before they scale to production.' },
  { q: 'Can we request a custom demo?', a: 'Yes. Share your use case and sample data; we will tailor a walkthrough or proof-of-value session.' },
  { q: 'How quickly can a PoC be built?', a: 'Most PoCs are delivered in 2–4 weeks with clear success criteria and security reviews.' },
];

const InnovationLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>, w = 1000, h = 600) => {
    const img = e.currentTarget as HTMLImageElement;
    img.onerror = null;
    img.src = `https://picsum.photos/${w}/${h}?blur=1`;
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      {/* Hero */}
      <section className="relative py-20">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
            alt="Innovation Lab"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={(e) => handleImgError(e, 1600, 900)}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-blue-800/70 to-blue-700/70"></div>
        </div>
        <div className="relative container-custom text-white">
          <button className="inline-flex items-center mb-4 text-blue-100 hover:text-white transition" onClick={() => navigate('/solutions')}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Solutions
          </button>
          <div className="inline-flex items-center px-3 py-1 bg-white/10 rounded-full ring-1 ring-white/20 mb-4">
            <FlaskConical className="w-4 h-4 mr-2" />
            Innovation Lab
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Build the Future, Faster</h1>
          <p className="text-blue-100 max-w-3xl">Prototype, validate, and scale ideas with our applied research teams across AI, cloud, security, and engineering excellence.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {['Rapid PoCs', 'Security-by-design', 'Production-readiness', 'Partner ecosystem'].map((tag) => (
              <span key={tag} className="px-3 py-1 bg-white/10 text-blue-100 rounded-full text-sm ring-1 ring-white/10">{tag}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="flex flex-wrap gap-3 mb-8">
            {[
              { key: 'overview', label: 'Overview' },
              { key: 'research', label: 'Research Areas' },
              { key: 'demos', label: 'Interactive Demos' },
              { key: 'roadmap', label: 'Roadmap' },
            ].map((t) => (
              <button
                key={t.key}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${activeTab === t.key ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-blue-50'}`}
                onClick={() => setActiveTab(t.key as TabKey)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Overview */}
          {activeTab === 'overview' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="grid lg:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">From Idea to Impact</h2>
                <p className="text-gray-700 mb-4">We combine domain expertise, platform accelerators, and robust delivery practices to turn concepts into business outcomes—quickly and safely.</p>
                <div className="space-y-3">
                  {[{ icon: <Sparkles className="w-5 h-5 text-blue-600" />, t: 'Discovery & Design' }, { icon: <Microscope className="w-5 h-5 text-blue-600" />, t: 'Prototype & Validate' }, { icon: <Rocket className="w-5 h-5 text-blue-600" />, t: 'Scale & Operate' }].map((i) => (
                    <div key={i.t} className="flex items-center p-3 rounded-lg border border-gray-200 bg-white">
                      <div className="mr-3">{i.icon}</div>
                      <div className="font-medium text-gray-900">{i.t}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {['overview-1', 'overview-2', 'overview-3', 'overview-4'].map((seed, idx) => (
                  <motion.img
                    key={seed}
                    src={`https://picsum.photos/seed/${seed}/600/380`}
                    alt="Innovation lab visual"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(e) => handleImgError(e, 600, 380)}
                    className={`w-full h-40 object-cover rounded-xl shadow ${idx % 2 === 0 ? 'mt-4' : ''}`}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.4 }}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* Research Areas */}
          {activeTab === 'research' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {researchAreas.map((area) => (
                <div key={area.title} className="bg-white rounded-xl shadow border border-gray-100 p-5">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-50 text-blue-700 rounded-xl mb-4">{area.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{area.title}</h3>
                  <ul className="text-gray-700 space-y-1 text-sm">
                    {area.points.map((p) => (
                      <li key={p} className="flex items-center"><ChevronRight className="w-4 h-4 text-blue-600 mr-1" />{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          )}

          {/* Demos */}
          {activeTab === 'demos' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="grid lg:grid-cols-3 gap-6">
              {demoCards.map((d) => (
                <div key={d.title} className="group rounded-2xl overflow-hidden shadow-lg border border-gray-100 bg-white">
                  <div className="relative">
                    <img
                      src={d.thumb}
                      alt={d.title}
                      className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={(e) => handleImgError(e, 800, 500)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    <button
                      type="button"
                      className="absolute bottom-3 right-3 inline-flex items-center px-3 py-1.5 bg-white text-gray-900 rounded-md text-sm shadow hover:bg-gray-50"
                      onClick={() => window.alert('Interactive demo coming soon')}
                    >
                      <PlayCircle className="w-4 h-4 mr-1" /> Preview
                    </button>
                  </div>
                  <div className="p-5">
                    <h4 className="text-base font-semibold text-gray-900 mb-1">{d.title}</h4>
                    <p className="text-sm text-gray-700">{d.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* Roadmap */}
          {activeTab === 'roadmap' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {timeline.map((t) => (
                <div key={`${t.q}-${t.year}`} className="rounded-2xl p-5 bg-gradient-to-b from-blue-50 to-white border border-blue-100">
                  <div className="text-sm font-medium text-blue-700 mb-1">{t.q} {t.year}</div>
                  <ul className="text-gray-800 space-y-2 text-sm">
                    {t.items.map((i) => (
                      <li key={i} className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-2"></span>
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          )}

          {/* FAQ */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {faqs.map((f) => (
              <div key={f.q} className="bg-white rounded-xl shadow border border-gray-100 p-5">
                <h4 className="font-semibold text-gray-900 mb-2">{f.q}</h4>
                <p className="text-gray-700 text-sm">{f.a}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 rounded-2xl p-6 bg-gradient-to-r from-blue-600 to-cyan-600 text-white flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-3"><FlaskConical className="w-6 h-6" /></div>
              <div>
                <div className="text-lg font-semibold">Book a Lab Session</div>
                <div className="text-blue-100 text-sm">Share goals and data; we’ll craft a focused PoC plan.</div>
              </div>
            </div>
            <a href="/contact" className="inline-flex items-center bg-white text-blue-900 font-semibold px-5 py-2 rounded-lg hover:bg-blue-50">
              Talk to an Expert <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default InnovationLab;


