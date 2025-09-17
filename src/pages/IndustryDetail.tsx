import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

type IndustryConfig = {
  title: string;
  description: string;
  image: string;
  solutions: string[];
  capabilities?: string[];
  useCases?: string[];
  challenges?: string[];
  highlights?: { kpi: string; note: string }[];
};

const INDUSTRIES: Record<string, IndustryConfig> = {
  'healthcare': {
    title: 'Healthcare',
    description: 'Digital health platforms, care coordination, and data-driven outcomes across providers and payers.',
    image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    solutions: ['Electronic Health Records', 'Telemedicine', 'Medical IoT', 'Healthcare Analytics'],
    capabilities: ['FHIR/HL7 Interoperability', 'Patient Portals & Telehealth', 'Claims & Adjudication Workflows', 'PHI Security & Compliance'],
    useCases: ['Remote patient monitoring', 'Care pathway optimization', 'Provider credentialing automation'],
    challenges: ['Fragmented data across systems', 'Strict compliance requirements (HIPAA/GDPR)', 'Legacy EMR integration'],
    highlights: [
      { kpi: '35% faster triage', note: 'with telehealth intake automation' },
      { kpi: '99.9% PHI protection', note: 'via encryption and zero trust' },
      { kpi: '2x analytics adoption', note: 'with clinician-friendly dashboards' }
    ]
  },
  'retail': {
    title: 'Retail & E-commerce',
    description: 'Omnichannel commerce, intelligent merchandising, and delightful shopper experiences across web, mobile, store, and marketplace.',
    image: 'https://images.pexels.com/photos/1005638/pexels-photo-1005638.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    solutions: [
      'Headless E-commerce Platforms',
      'Unified Inventory & Order Management (OMS)',
      'Personalization & Recommendation Engines',
      'Loyalty, Offers & Subscriptions',
      'Store POS Modernization',
      'Marketplace Integrations (Amazon, Flipkart, ONDC)'
    ],
    capabilities: [
      'Headless & Composable Commerce (React/Next, Shopify/Hydrogen, Medusa)',
      'Search & Merchandising (Algolia, Elasticsearch)',
      'Customer 360 & CDP integrations',
      'Real-time Analytics & Attribution',
      'Payments, Tax & Invoicing Compliance',
      'Scalable Cloud Infra & Cost Optimization'
    ],
    useCases: [
      'BOPIS/BORIS (Buy Online, Pick-up/Return In Store)',
      'Same-day delivery and hyperlocal fulfillment',
      'Abandoned cart recovery with AI nudges',
      'Seller onboarding and marketplace management'
    ],
    challenges: [
      'Fragmented systems across online and store channels',
      'Low conversion due to slow pages and poor search',
      'Inventory inaccuracies and stock-outs',
      'Complex promotions, returns and taxation rules'
    ],
    highlights: [
      { kpi: '25% conversion uplift', note: 'via headless storefront and lightning search' },
      { kpi: '30% faster order cycle', note: 'with OMS and automated picking' },
      { kpi: '50ms P95 search', note: 'through tuned indices and caching' }
    ]
  },
  // Alias to match slugified title from grid links
  'retail-and-e-commerce': {
    title: 'Retail & E-commerce',
    description: 'Omnichannel commerce, intelligent merchandising, and delightful shopper experiences across web, mobile, store, and marketplace.',
    image: 'https://images.pexels.com/photos/1005638/pexels-photo-1005638.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    solutions: [
      'Headless E-commerce Platforms',
      'Unified Inventory & Order Management (OMS)',
      'Personalization & Recommendation Engines',
      'Loyalty, Offers & Subscriptions',
      'Store POS Modernization',
      'Marketplace Integrations (Amazon, Flipkart, ONDC)'
    ],
    capabilities: [
      'Headless & Composable Commerce (React/Next, Shopify/Hydrogen, Medusa)',
      'Search & Merchandising (Algolia, Elasticsearch)',
      'Customer 360 & CDP integrations',
      'Real-time Analytics & Attribution',
      'Payments, Tax & Invoicing Compliance',
      'Scalable Cloud Infra & Cost Optimization'
    ],
    useCases: [
      'BOPIS/BORIS (Buy Online, Pick-up/Return In Store)',
      'Same-day delivery and hyperlocal fulfillment',
      'Abandoned cart recovery with AI nudges',
      'Seller onboarding and marketplace management'
    ],
    challenges: [
      'Fragmented systems across online and store channels',
      'Low conversion due to slow pages and poor search',
      'Inventory inaccuracies and stock-outs',
      'Complex promotions, returns and taxation rules'
    ],
    highlights: [
      { kpi: '25% conversion uplift', note: 'via headless storefront and lightning search' },
      { kpi: '30% faster order cycle', note: 'with OMS and automated picking' },
      { kpi: '50ms P95 search', note: 'through tuned indices and caching' }
    ]
  },
  'fintech': {
    title: 'Fintech',
    description: 'Next‑gen banking and payments with secure platforms, AI risk controls, and modern cores.',
    image: 'https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    solutions: ['Payment Gateways', 'Blockchain', 'Risk Management', 'Regulatory Compliance'],
    capabilities: ['Instant Payments (UPI/ISO 20022)', 'KYC/AML orchestration', 'Core banking integrations', 'Ledger & reconciliation'],
    useCases: ['BNPL and card issuance', 'Fraud detection with ML', 'Regulatory reporting automation'],
    challenges: ['Latency-sensitive workflows', 'Strong security posture & audits', 'Evolving regulatory landscape'],
    highlights: [
      { kpi: '50ms auth latency', note: 'for payment authorization flows' },
      { kpi: '99.99% availability', note: 'on cloud-native rails' },
      { kpi: '40% fraud reduction', note: 'with ML-based scoring' }
    ]
  },
  'manufacturing': {
    title: 'Manufacturing',
    description: 'Smart factories with connected assets, predictive maintenance, and digital twins.',
    image: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    solutions: ['Industry 4.0', 'IoT Integration', 'Supply Chain', 'Quality Control'],
    capabilities: ['Edge IoT & telemetry', 'MES/ERP integration', 'OEE dashboards', 'Anomaly detection'],
    useCases: ['Condition monitoring', 'Automated quality inspection', 'Production scheduling optimization'],
    challenges: ['Legacy PLC integrations', 'Downtime risk', 'Data volume from sensors'],
    highlights: [
      { kpi: '20% OEE improvement', note: 'via real-time insights' },
      { kpi: '30% downtime reduction', note: 'with predictive maintenance' },
      { kpi: '15% scrap reduction', note: 'using vision-based QA' }
    ]
  },
  'education': {
    title: 'Education',
    description: 'Engaging digital learning with personalized journeys, analytics, and scalable delivery.',
    image: 'https://images.pexels.com/photos/1181534/pexels-photo-1181534.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    solutions: ['LMS Platforms', 'Virtual Classrooms', 'Student Analytics', 'Mobile Learning'],
    capabilities: ['SCORM/xAPI support', 'Proctoring & assessments', 'Adaptive learning engines', 'Parent & teacher portals'],
    useCases: ['Hybrid classrooms at scale', 'Outcome tracking dashboards', 'Skill-based learning paths'],
    challenges: ['Device diversity & bandwidth', 'Academic integrity', 'Accessibility compliance'],
    highlights: [
      { kpi: '2x student engagement', note: 'with adaptive content' },
      { kpi: '99.9% uptime', note: 'during peak exam windows' },
      { kpi: '25% faster content rollout', note: 'through modular authoring' }
    ]
  },
  'real-estate': {
    title: 'Real Estate',
    description: 'Digitized leasing, property operations, and immersive discovery for buyers and tenants.',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    solutions: ['Property Management', 'Virtual Tours', 'CRM Systems', 'Market Analytics'],
    capabilities: ['Listings & CRM', 'Payments & invoicing', 'AR/VR tours', 'Maintenance workflows'],
    useCases: ['Broker productivity portals', 'Tenant apps', 'Dynamic pricing analytics'],
    challenges: ['Fragmented listings data', 'Fraud prevention', 'Regulatory compliance'],
    highlights: [
      { kpi: '3x lead-to-visit rate', note: 'using immersive tours' },
      { kpi: '25% faster turnarounds', note: 'via automated maintenance' },
      { kpi: '15% ops cost reduction', note: 'through digitized workflows' }
    ]
  },
  'logistics': {
    title: 'Logistics & Supply Chain',
    description: 'Fleet tracking, route optimization, warehouse automation, and end-to-end visibility.',
    image: 'https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    solutions: ['Fleet Telematics', 'Route Optimization', 'Warehouse Automation', 'Track & Trace']
  },
  'energy': {
    title: 'Energy & Utilities',
    description: 'Smart metering, outage management, and predictive maintenance for critical assets.',
    image: 'https://images.pexels.com/photos/157827/pexels-photo-157827.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    solutions: ['Smart Metering', 'Asset Monitoring', 'Demand Forecasting', 'Outage Management']
  },
  'automotive': {
    title: 'Automotive',
    description: 'Connected vehicles, digital dealerships, and manufacturing digitization.',
    image: 'https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    solutions: ['Connected Car', 'Dealer Platforms', 'Manufacturing Execution', 'Quality Analytics']
  },
  'telecom': {
    title: 'Telecom',
    description: 'Network analytics, OSS/BSS modernization, and customer experience platforms.',
    image: 'https://images.pexels.com/photos/821754/pexels-photo-821754.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    solutions: ['OSS/BSS', '5G Analytics', 'Self-care Portals', 'Churn Prediction']
  },
  'media': {
    title: 'Media & Entertainment',
    description: 'OTT platforms, content management, and audience analytics for growth.',
    image: 'https://images.pexels.com/photos/799137/pexels-photo-799137.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    solutions: ['OTT & Streaming', 'Content CMS', 'AdTech Integrations', 'Audience Analytics']
  },
  'public-sector': {
    title: 'Public Sector',
    description: 'Citizen services portals, case management, and secure digital infrastructure.',
    image: 'https://images.pexels.com/photos/356079/pexels-photo-356079.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    solutions: ['Citizen Portals', 'Case Management', 'Open Data Platforms', 'Identity & Access']
  }
};

const IndustryDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const data = slug ? INDUSTRIES[slug] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const img = e.currentTarget as HTMLImageElement;
    img.onerror = null;
    img.src = 'https://picsum.photos/1600/900?blur=1';
  };

  if (!data) {
    return (
      <section className="section-padding">
        <div className="container-custom text-center">
          <h1 className="text-3xl font-bold mb-4">Industry Not Found</h1>
          <p className="text-gray-600 mb-6">The industry you are looking for does not exist.</p>
          <button className="btn-primary" onClick={() => navigate('/industries')}>Back to Industries</button>
        </div>
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      {/* Hero */}
      <section className="relative py-20">
        <div className="absolute inset-0">
          <img src={data.image} alt={data.title} className="w-full h-full object-cover" loading="eager" decoding="async" referrerPolicy="no-referrer" onError={handleImgError} />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-blue-800/70 to-blue-700/70"></div>
        </div>
        <div className="relative container-custom text-white">
          <button className="inline-flex items-center mb-6 text-blue-100 hover:text-white transition" onClick={() => navigate('/industries')}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Industries
          </button>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{data.title}</h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl">{data.description}</p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-custom">
          {/* Solutions section */}
          <h2 className="text-2xl font-bold mb-6">Solutions We Provide</h2>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {data.solutions.map((s) => (
              <div key={s} className="flex items-start p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-green-600 mr-3 mt-0.5" />
                <span className="text-gray-700">{s}</span>
              </div>
            ))}
          </div>

          {/* Capabilities for industries that define it */}
          {data.capabilities && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Core Capabilities</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {data.capabilities.map((c) => (
                  <div key={c} className="p-4 rounded-lg border border-gray-200 bg-white">{c}</div>
                ))}
              </div>
            </div>
          )}

          {/* Use cases if available */}
          {data.useCases && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">High-Impact Use Cases</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {data.useCases.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Industry Challenges */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Key Industry Challenges</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {(data.challenges || ["Legacy systems and data silos","Regulatory compliance and security","Real-time analytics at scale","Customer experience and personalization"]).map((c) => (
                <div key={c} className="p-4 rounded-lg border border-gray-200 bg-gray-50">{c}</div>
              ))}
            </div>
          </div>

          {/* Case study style highlights */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Impact Highlights</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {(data.highlights || [
                { kpi: '40% faster release cycles', note: 'through CI/CD automation' },
                { kpi: '99.95% uptime', note: 'with cloud resilience' },
                { kpi: '3x insights speed', note: 'via modern data stacks' },
              ]).map((item) => (
                <div key={item.kpi} className="p-5 rounded-xl border border-gray-200 text-center">
                  <div className="text-xl font-bold text-gray-900">{item.kpi}</div>
                  <div className="text-sm text-gray-600">{item.note}</div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="rounded-xl p-6 bg-blue-50 border border-blue-200 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-blue-900">Ready to transform your {data.title.toLowerCase()} operations?</h3>
              <p className="text-sm text-blue-800">Talk to our domain experts to explore a tailored roadmap.</p>
            </div>
            <button className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg" onClick={() => navigate('/contact')}>
              Contact Us
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default IndustryDetail;


