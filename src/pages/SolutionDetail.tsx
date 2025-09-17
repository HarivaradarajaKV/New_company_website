import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

type SolutionConfig = {
  title: string;
  subtitle: string;
  hero: string;
  overview: string;
  features: string[];
  benefits: string[];
  capabilities: string[];
  metrics: { label: string; value: string }[];
};

const SOLUTIONS: Record<string, SolutionConfig> = {
  'ai-powered-analytics': {
    title: 'AI-Powered Analytics',
    subtitle: 'From raw data to real-time decisions',
    hero: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    overview:
      'Leverage machine learning and modern data platforms to surface insights, predict outcomes, and automate actions across your business.',
    features: ['Predictive models', 'Streaming analytics', 'NLP & vision', 'AutoML pipelines', 'MLOps'],
    benefits: ['Faster decisions', 'Revenue uplift', 'Risk reduction', 'Operational efficiency'],
    capabilities: ['Feature stores', 'Model monitoring', 'Data quality & lineage', 'Experiment tracking'],
    metrics: [
      { label: 'Model accuracy', value: '95%' },
      { label: 'Time-to-insight', value: '3x faster' },
      { label: 'Cost reduction', value: '60%' },
    ],
  },
  'cloud-first-architecture': {
    title: 'Cloud-First Architecture',
    subtitle: 'Scale securely, pay only for what you use',
    hero: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    overview:
      'Design and build resilient, performant, and cost-optimized infrastructure on AWS, Azure, and GCP with automation at the core.',
    features: ['Multi-cloud landing zone', 'IaC & GitOps', 'Auto-scaling & HA', 'DR & backups'],
    benefits: ['99.9% uptime', '40% savings', '5x performance', 'Security by default'],
    capabilities: ['Kubernetes platforms', 'Serverless architectures', 'Observability stacks', 'FinOps'],
    metrics: [
      { label: 'Uptime', value: '99.9%' },
      { label: 'Cost savings', value: '40%' },
      { label: 'Perf gain', value: '5x' },
    ],
  },
  'zero-trust-security': {
    title: 'Zero Trust Security',
    subtitle: 'Never trust, always verify',
    hero: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    overview:
      'A holistic security strategy that continuously verifies users, devices, and workloads while minimizing blast radius.',
    features: ['Identity-aware access', 'Threat detection', 'Compliance automation', 'Security posture management'],
    benefits: ['99.8% threat coverage', 'Audit readiness', 'Least-privilege access', 'Rapid incident response'],
    capabilities: ['SSO/MFA', 'SIEM/SOAR', 'CSPM & CWPP', 'DevSecOps'],
    metrics: [
      { label: 'Threat detection', value: '99.8%' },
      { label: 'Compliance', value: '100%' },
      { label: 'Response speed', value: '10x' },
    ],
  },
};

const SolutionDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const data = slug ? SOLUTIONS[slug] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!data) {
    return (
      <section className="section-padding">
        <div className="container-custom text-center">
          <h1 className="text-3xl font-bold mb-4">Solution Not Found</h1>
          <p className="text-gray-600 mb-6">The solution you are looking for does not exist.</p>
          <button className="btn-primary" onClick={() => navigate('/solutions')}>Back to Solutions</button>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative py-20">
        <div className="absolute inset-0">
          <img src={data.hero} alt={data.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-blue-800/70 to-blue-700/70"></div>
        </div>
        <div className="relative container-custom text-white">
          <button className="inline-flex items-center mb-6 text-blue-100 hover:text-white transition" onClick={() => navigate('/solutions')}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Solutions
          </button>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">{data.title}</h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl">{data.subtitle}</p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-custom grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-10">
            <section>
              <h2 className="text-2xl font-bold mb-4">Overview</h2>
              <p className="text-gray-700 leading-relaxed">{data.overview}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Key Features</h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {data.features.map((f) => (
                  <li key={f} className="flex items-start"><CheckCircle2 className="w-5 h-5 text-blue-600 mr-2 mt-0.5" />{f}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Business Benefits</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {data.benefits.map((b) => (
                  <div key={b} className="p-4 rounded-lg bg-gray-50 border border-gray-200">{b}</div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Technical Capabilities</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {data.capabilities.map((c) => (
                  <div key={c} className="p-4 rounded-lg border border-gray-200">{c}</div>
                ))}
              </div>
            </section>
          </div>

          <aside>
            <div className="rounded-xl p-6 text-white bg-gradient-to-r from-blue-600 to-cyan-600 sticky top-24">
              <h3 className="text-xl font-semibold mb-3">Outcome Snapshot</h3>
              <div className="space-y-3">
                {data.metrics.map((m) => (
                  <div key={m.label} className="bg-white/10 rounded-lg px-4 py-3 flex items-center justify-between">
                    <span className="text-blue-100">{m.label}</span>
                    <span className="text-white font-bold">{m.value}</span>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 bg-white text-blue-900 font-semibold rounded-lg py-2 hover:bg-blue-50 transition" onClick={() => navigate('/contact')}>
                Talk to an Expert
              </button>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default SolutionDetail;


