import React, { useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { BarChart3, Cog, Smartphone, Zap, ArrowRight, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const platforms = [
  {
    icon: <Smartphone className="w-8 h-8" />,
    title: 'Digital Experience Platform',
    description: 'Unified customer experience across web, mobile, and in-store touchpoints with personalization and analytics.',
    features: ['Omnichannel UX', 'Personalization', 'A/B Testing', 'Content Management']
  },
  {
    icon: <BarChart3 className="w-8 h-8" />,
    title: 'Business Intelligence Suite',
    description: 'Self-serve analytics, governed data models, and operational dashboards for all teams.',
    features: ['Data Modeling', 'Self-Serve Dashboards', 'Embedded Analytics', 'Row-Level Security']
  },
  {
    icon: <Cog className="w-8 h-8" />,
    title: 'Process Automation Hub',
    description: 'Orchestrate workflows across systems with human-in-the-loop approvals and audit trails.',
    features: ['Workflow Designer', 'Human-in-the-Loop', 'Integrations', 'Audit & Compliance']
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Integration Platform',
    description: 'Connect SaaS and on-prem systems securely with connectors, queues, and monitoring.',
    features: ['Prebuilt Connectors', 'Event Streams', 'Retry & DLQs', 'Observability']
  }
];

const Platforms: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="relative py-16 md:py-20 bg-gradient-to-br from-blue-50 to-cyan-50">
          <div className="container-custom">
            <div className="flex items-center justify-between mb-3">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Explore All Platforms</h1>
              <button onClick={() => navigate('/solutions')} className="inline-flex items-center text-blue-700 hover:text-blue-800 font-medium">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Solutions
              </button>
            </div>
            <p className="text-gray-700 max-w-3xl">A suite of modular platforms to accelerate your digital transformation with best-in-class UX, analytics, automation, and integration.</p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-custom grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {platforms.map((p) => {
              const slug = slugify(p.title);
              const images = [
                `https://picsum.photos/seed/${slug}-1/400/240`,
                `https://picsum.photos/seed/${slug}-2/400/240`,
                `https://picsum.photos/seed/${slug}-3/400/240`
              ];
              return (
              <div key={p.title} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 flex flex-col">
                <div className="w-14 h-14 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
                  {p.icon}
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">{p.title}</h2>
                <p className="text-gray-600 mb-4">{p.description}</p>
                {/* Compact interactive image gallery */}
                <div className="grid grid-cols-3 gap-2 mb-6">
                  {images.map((src) => (
                    <button
                      key={src}
                      type="button"
                      className="relative group rounded-lg overflow-hidden"
                      onClick={() => window.open(src, '_blank')}
                      aria-label={`Preview ${p.title}`}
                    >
                      <img
                        src={src}
                        alt={`${p.title} preview`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={(e) => { const img = e.currentTarget as HTMLImageElement; img.onerror = null; img.src = 'https://picsum.photos/400/240?blur=1'; }}
                        className="w-full h-20 object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5 group-hover:ring-black/10" />
                    </button>
                  ))}
                </div>
                <ul className="list-disc list-inside text-gray-700 space-y-1 mb-6">
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <button className="mt-auto inline-flex items-center text-blue-600 font-semibold hover:text-blue-700" onClick={() => navigate('/contact')}>
                  Contact Us
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </div>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Platforms;

function slugify(title: string): string {
  return title.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}


