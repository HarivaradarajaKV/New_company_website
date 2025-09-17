import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

type InsightData = {
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  category: string;
  content: string[];
};

const ARTICLES: Record<string, InsightData> = {
  'the-future-of-ai-in-enterprise-trends-and-predictions-for-2025': {
    title: 'The Future of AI in Enterprise: Trends and Predictions for 2025',
    excerpt: 'Explore how artificial intelligence is reshaping business operations and what leaders need to know to stay competitive in the evolving digital landscape.',
    author: 'Harivaradaraja K V',
    date: 'March 15, 2025',
    readTime: '8 min read',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    category: 'AI & Machine Learning',
    content: [
      'Artificial Intelligence (AI) has rapidly transformed from an experimental technology into a core driver of enterprise innovation. By 2025, enterprises across industries are expected to rely on AI not merely as a tool for automation, but as a strategic enabler for growth, resilience, and decision-making. The future of AI in enterprise can be understood through key trends and predictions that highlight its evolving role.',
      '1) AI as a Strategic Business Partner — Prediction: Enterprises will move beyond using AI for isolated tasks like chatbots or recommendation engines, adopting it as a central decision-making partner. Trend: C-suite leaders will increasingly rely on AI-driven analytics for financial forecasting, risk assessment, and supply chain optimization. Impact: AI will not just support employees but co-create business strategies through predictive modeling and simulation.',
      '2) Rise of Generative AI in Business Operations — Prediction: Generative AI will be deeply embedded into workflows, enabling the creation of reports, designs, marketing campaigns, and even code. Trend: Content generation, personalized customer communication, and product design will be streamlined using AI-driven creativity. Impact: Faster innovation cycles and reduced dependency on repetitive human tasks.',
      '3) Hyper-Personalization of Customer Experiences — Prediction: AI systems will deliver ultra-tailored customer journeys, predicting needs before customers express them. Trend: AI-powered recommendation engines will evolve into “anticipation engines,” predicting behavior using multi-source data. Impact: Improved customer satisfaction, loyalty, and increased conversion rates.',
      '4) AI for Autonomous Enterprises — Prediction: Enterprises will move closer to becoming “autonomous organizations,” where AI systems handle routine decision-making without human intervention. Trend: AI-driven automation in HR, finance, and IT will minimize manual workflows. Impact: Reduced operational costs, faster response times, and agility in adapting to market shifts.',
      '5) Responsible and Ethical AI Adoption — Prediction: AI ethics, transparency, and regulation will dominate enterprise AI strategies in 2025. Trend: Enterprises will prioritize explainable AI, fairness, and compliance with global AI governance policies. Impact: Organizations that invest in ethical AI will gain consumer trust and avoid legal risks.',
      '6) AI-Powered Cybersecurity — Prediction: With increasing cyber threats, enterprises will adopt AI-driven security systems capable of detecting anomalies and preventing attacks in real time. Trend: Security tools will evolve from reactive defense to predictive prevention. Impact: Enhanced protection of sensitive enterprise data, safeguarding reputation and compliance.',
      '7) Democratization of AI — Prediction: No-code and low-code AI platforms will enable non-technical employees to harness AI capabilities. Trend: Citizen developers will create AI-driven tools without deep programming knowledge. Impact: Broader adoption of AI across departments, breaking silos and fostering innovation.',
      '8) Human-AI Collaboration at Scale — Prediction: The workplace will witness deeper integration of human skills and AI capabilities. Trend: AI will augment, not replace, employees by handling routine work while humans focus on creativity, empathy, and critical thinking. Impact: Enhanced workforce productivity and new job roles around AI oversight and strategy.',
      '9) AI in Sustainability and ESG — Prediction: Enterprises will use AI to monitor carbon footprints, optimize resource usage, and ensure compliance with sustainability goals. Trend: AI models will track energy consumption, optimize logistics for eco-friendliness, and forecast climate risks. Impact: Organizations adopting AI-driven sustainability practices will gain a competitive edge and attract socially conscious stakeholders.',
      '10) AI-First Enterprise Ecosystems — Prediction: By 2025, enterprises will adopt an “AI-first” mindset, embedding intelligence into every product, service, and process. Trend: Cloud-based AI platforms, edge AI, and real-time analytics will form the backbone of enterprise operations. Impact: Organizations that embrace AI-first strategies will lead in innovation, resilience, and global competitiveness.',
      'Conclusion — The future of AI in enterprises by 2025 is not about replacing humans but about redefining enterprises as adaptive, intelligent ecosystems. Businesses that adopt AI responsibly, strategically, and innovatively will not only survive but thrive in the digital-first economy. From hyper-personalization to autonomous decision-making, AI is poised to become the backbone of enterprise transformation in the years ahead.'
    ]
  },
  'adaptive-manufacturing-building-resilient-flexible-operations': {
    title: 'Adaptive Manufacturing: Building Resilient, Flexible Operations',
    excerpt: 'How AI-powered manufacturing creates agility and sustainability across the value chain.',
    author: 'RanjithKumar C',
    date: 'March 11, 2025',
    readTime: '7 min read',
    image: 'https://images.pexels.com/photos/3735761/pexels-photo-3735761.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    category: 'Manufacturing',
    content: [
      'Manufacturing is undergoing a profound transformation in response to rapidly changing global demands, technological advancements, and market uncertainties. Traditional linear and rigid models of production are giving way to adaptive manufacturing, where resilience and flexibility are prioritized. Adaptive manufacturing represents a strategic shift from static operations to dynamic, responsive, and data-driven ecosystems that can withstand disruptions, meet diverse customer needs, and enable sustainable growth.',
      '1) Understanding Adaptive Manufacturing — Adaptive manufacturing refers to the use of advanced technologies, intelligent systems, and flexible production models to adjust operations in real time. Instead of being confined to fixed schedules and rigid supply chains, adaptive systems continuously analyze data, learn from changing conditions, and optimize processes. Core principle: flexibility in production capacity, resources, and workflows. Goal: build resilient operations that can quickly respond to disruptions (supply chain breakdowns, demand fluctuations, labor shortages, geopolitical events, pandemics, etc.).',
      '2) Key Drivers — Market volatility (shorter product life cycles, global competition); supply chain disruptions (delays, material shortages, transportation challenges); technological advancements (AI, IoT, robotics, cloud); sustainability pressure (energy efficiency, waste reduction); mass customization (personalized products at scale).',
      '3) Core Components — Smart factories: IoT sensors, digital twins, and cyber-physical systems for real-time monitoring and optimization, with predictive maintenance to reduce downtime. AI & ML: analytics for demand forecasting, process control, defect detection, and self-learning systems that improve over time. Flexible automation & robotics: cobots that adapt to different tasks and modular lines reconfigured quickly. Cloud & edge computing: faster decisions with distributed processing and secure, scalable access to production data. Agile supply chains: integrated supplier/logistics platforms and adaptive sourcing. Human–machine collaboration: AI tools and AR/VR for training and real-time problem solving.',
      '4) Benefits — Resilience: maintain operations during disruptions; Flexibility: respond to demand and product changes; Efficiency: reduced waste, energy optimization, higher productivity; Customization: customer-specific requirements without high costs; Sustainability: smarter resource allocation and eco-friendly practices.',
      '5) Challenges — High initial investment in digital infrastructure; workforce skill gaps in AI/robotics/data; cybersecurity risks with increased connectivity; integration complexity with legacy systems; change management and cultural resistance.',
      '6) The Future — By 2030, adaptive manufacturing becomes the norm: resilient ecosystems with smart factories, AI-driven supply chains, and collaborative robotics. With 5G, blockchain, and edge AI, manufacturers will achieve hyper-connected ecosystems (machines/suppliers/customers in real time), zero-downtime operations (predictive and self-healing), and sustainable production aligned with environmental goals.',
      'Conclusion — Adaptive manufacturing is not merely about upgrading machines; it is about redefining the DNA of manufacturing operations. Building resilience and flexibility ensures that enterprises can thrive in uncertain environments, innovate at speed, and meet evolving customer expectations. Organizations that invest in adaptive strategies today will lead the manufacturing landscape of tomorrow.'
    ]
  },
  'reimagining-retail-through-the-store-of-the-future': {
    title: 'Reimagining Retail Through the Store of the Future',
    excerpt: 'Discover how store intelligence optimizes operations and elevates customer experiences.',
    author: 'Harsha Sharma',
    date: 'March 8, 2025',
    readTime: '6 min read',
    image: 'https://images.pexels.com/photos/3962295/pexels-photo-3962295.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    category: 'Retail',
    content: [
      'Retail is entering a transformative era where physical and digital worlds merge to create immersive, intelligent, and personalized shopping experiences. The “Store of the Future” reframes retail spaces not as transactional points of sale, but as experiential hubs that blend technology, human connection, and data-driven insights—driven by shifting consumer behavior, rapid tech advancements, and the demand for flexible, engaging environments.',
      '1) Understanding the Store of the Future — A physical retail space empowered by digital innovation that delivers seamless, personalized, and immersive shopping. Beyond selling products, these stores become brand ecosystems that provide convenience, entertainment, community, and personalization across every touchpoint.',
      '2) Key Drivers — Evolving consumer expectations (convenience, instant gratification, engaging experiences); rise of e-commerce (stores must differentiate via touch and immersion); technological innovations (AI, IoT, AR/VR, robotics, smart payments); omnichannel integration (consistent online/mobile/offline journeys); sustainability and ethics (eco-friendly, socially responsible operations).',
      '3a) Seamless Omnichannel Integration — Unified profiles across channels; options like click‑and‑collect, curbside pickup, and ship‑from‑store; journey continuity (start online, finish in‑store) to eliminate friction.',
      '3b) Smart Stores & IoT — Sensors and cameras for traffic and preference tracking; automated inventory with real‑time restocking alerts; personalized promotions via beacons and context signals.',
      '3c) Immersive Experiences (AR/VR/XR) — Virtual fitting rooms, AR product trials for furniture/cosmetics, and gamified journeys to increase engagement and dwell time.',
      '3d) AI‑Powered Personalization — Tailored recommendations via predictive analytics; AI concierges/chatbots; dynamic pricing and promotions tuned to loyalty, demand, and margin.',
      '3e) Frictionless Checkout & Payments — Cashier‑less experiences (scan‑and‑go, sensor‑based), biometrics, and digital wallets that reduce queues and improve convenience.',
      '3f) Sustainability & Smart Design — Energy‑efficient lighting and eco‑materials; recycling programs and green supply chains; digital signage to reduce print waste and increase agility.',
      '3g) Community & Experience Hubs — Stores host workshops, events, and demos; hybrid footprints act as fulfillment nodes, service hubs, and social spaces that strengthen brand relationships.',
      '4) Benefits — Enhanced engagement via memorable experiences; data‑driven decisions from real‑time analytics; operational efficiency through automation; stronger loyalty via personalization; clear differentiation from pure‑play e‑commerce.',
      '5) Challenges — Technology investment costs; data privacy concerns with in‑store tracking; skills gaps for AI/IoT; and balancing automation with the human touch to maintain trust.',
      '6) Outlook — By 2030, stores evolve into “phygital” ecosystems where technology and human experience co‑exist. Expect hyper‑personalization powered by AI and big data; sustainability embedded in operations; autonomous functions (stocking, delivery robots, predictive supply chains); and immersive storytelling where retail becomes a brand experience as much as a purchase channel.',
      'Conclusion — The Store of the Future is not mere digitization—it reimagines retail’s role in people’s lives. By blending physical interaction, digital intelligence, and emotional engagement, stores become dynamic environments that inspire, connect, and empower. Retailers that embrace this transformation will thrive; those clinging to traditional models risk being left behind.'
    ]
  },
  'cloud-migration-strategies-a-complete-guide-for-enterprises': {
    title: 'Cloud Migration Strategies: A Complete Guide for Enterprises',
    excerpt: 'Learn best practices for migrating enterprise applications to the cloud while minimizing risks and maximizing benefits.',
    author: 'Harivaradaraja K V',
    date: 'March 12, 2025',
    readTime: '6 min read',
    image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    category: 'Cloud Computing',
    content: [
      'A phased migration plan with discovery, assessment, and landing zone setup reduces risk. Establish a multi-account strategy, identity and access, networking, guardrails, and observability as part of the landing zone.',
      'Choose migration patterns (rehost, replatform, refactor) based on ROI and time-to-market. Use a portfolio analysis to map apps to patterns and define success KPIs (cost, performance, security).',
      'Modernize dependencies as you migrate: managed databases, serverless compute, and containers can reduce ops overhead and improve resiliency. Bake in IaC (Terraform/CDK/Bicep) and GitOps for repeatability.',
      'Adopt a Cloud Operating Model: shared services, SRE practices, incident management, and cost visibility (FinOps) keep environments reliable and efficient post-migration.',
      'Security is non-negotiable: zero trust networking, key management, secrets hygiene, vulnerability scanning, and continuous compliance enforce posture at scale.'
    ]
  },
  'cybersecurity-trends-protecting-your-digital-assets-in-2025': {
    title: 'Cybersecurity Trends: Protecting Your Digital Assets in 2025',
    excerpt: 'Understanding the evolving threat landscape and implementing robust security measures for modern businesses.',
    author: 'RanjithKumar C',
    date: 'March 10, 2025',
    readTime: '5 min read',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    category: 'Cybersecurity',
    content: [
      'Zero trust, continuous verification, and exposure management become table stakes in 2025. Establish identity-aware access, micro-segmentation, device posture checks, and just-in-time privileges.',
      'Automation and AI-driven detection shorten time-to-respond and reduce attacker dwell time. SIEM/SOAR integrations, playbooks, and threat intel enrichment accelerate triage.',
      'Shift security left: SAST/DAST/IAST in CI, SBOM generation, dependency hygiene, and signed artifacts reduce supply chain risk.',
      'Measure and report risk: adopt security scorecards, control mapping (NIST/ISO/PCI), and continuous control monitoring to align with business and audit requirements.'
    ]
  },
  'devops-best-practices-building-efficient-ci-cd-pipelines': {
    title: 'DevOps Best Practices: Building Efficient CI/CD Pipelines',
    excerpt: 'Streamline your development process with proven DevOps methodologies and automation tools.',
    author: 'Prashanth H V',
    date: 'March 8, 2025',
    readTime: '7 min read',
    image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    category: 'DevOps',
    content: [
      'Standardize pipelines, shift-left testing, and use progressive delivery (canary, blue/green, feature flags) to improve reliability and reduce change failure rate.',
      'Measure DORA metrics to continuously improve throughput and stability. Instrument pipelines and environments to track lead time, deployment frequency, MTTR, and change failure rate.',
      'Codify everything: IaC for infra, pipeline-as-code for CI/CD, policy-as-code for governance. Reusable templates and golden paths increase consistency and velocity.',
      'Bake in quality gates: unit, integration, contract, e2e tests; security and compliance checks; performance budgets; and SLO validation before promotion.'
    ]
  },
  'digital-transformation-success-stories-from-healthcare-industry': {
    title: 'Digital Transformation Success Stories from Healthcare Industry',
    excerpt: 'How leading healthcare organizations leveraged technology to improve patient outcomes and operational efficiency.',
    author: 'Pramodgouda N B',
    date: 'March 5, 2025',
    readTime: '10 min read',
    image: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    category: 'Case Study',
    content: [
      'Healthcare providers deploy AI triage, remote monitoring, and interoperability to improve outcomes across providers and payers. Unified data models and FHIR/HL7 bridges unlock a longitudinal patient view.',
      'Case studies show measurable gains: readmission reduction, accelerated prior authorization, and higher patient satisfaction via digital front doors.',
      'Operational impact includes improved care coordination, fewer manual handoffs, and standardized clinical pathways informed by analytics.',
      'Security and compliance remain central: PHI protection, audit trails, and zero trust guardrails ensure safe scaling of digital capabilities.'
    ]
  },
  'web-development-trends-2025-what-developers-need-to-know': {
    title: 'Web Development Trends 2025: What Developers Need to Know',
    excerpt: 'Stay ahead of the curve with the latest web development technologies, frameworks, and best practices.',
    author: 'Harsha Sharma',
    date: 'March 3, 2025',
    readTime: '6 min read',
    image: 'https://images.pexels.com/photos/1181472/pexels-photo-1181472.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    category: 'Web Development',
    content: [
      'Edge rendering, server components, and AI tooling reshape delivery architectures and developer workflows. Hybrid SSR/SSG patterns optimize TTFB and SEO while keeping DX high.',
      'Performance budgets and accessibility by default remain critical. Adopt Core Web Vitals SLIs, automate audits (Lighthouse/AXE), and enforce budgets in CI.',
      'Component governance matters: design systems, tokens, and typed APIs improve reuse and consistency across micro-frontends.',
      'Security and privacy shift left: CSP, Subresource Integrity, dependency vetting, and least-privilege tokens reduce supply chain and runtime risks.'
    ]
  },
  'api-security-best-practices-for-modern-applications': {
    title: 'API Security: Best Practices for Modern Applications',
    excerpt: 'Comprehensive guide to securing APIs and protecting your applications from common vulnerabilities.',
    author: 'Harivaradaraja K V',
    date: 'February 28, 2025',
    readTime: '8 min read',
    image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?w=1600&h=900&auto=compress&cs=tinysrgb&fit=crop',
    category: 'API Security',
    content: [
      'Adopt strong identity (OAuth2/OIDC), least-privilege scopes, and defense in depth for API ecosystems. Use mTLS and signed tokens to protect service-to-service traffic.',
      'OWASP API Security Top 10 should guide testing and continuous monitoring. Implement rate limiting, input validation, schema-first design, and strict error handling to reduce leakage.',
      'Centralize visibility: API gateways, discovery, inventory, and posture assessments identify shadow and zombie APIs.',
      'Operationalize security: threat modeling, automated scanning in CI, WAF rules tuned to schemas, and anomaly detection help catch attacks early.'
    ]
  }
};

const InsightDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const data = slug ? ARTICLES[slug] : undefined;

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
          <h1 className="text-3xl font-bold mb-4">Article Not Found</h1>
          <p className="text-gray-600 mb-6">The article you are looking for does not exist.</p>
          <button className="btn-primary" onClick={() => navigate('/insights')}>Back to Insights</button>
        </div>
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <section className="relative py-20">
        <div className="absolute inset-0">
          <img src={data.image} alt={data.title} className="w-full h-full object-cover" loading="eager" decoding="async" referrerPolicy="no-referrer" onError={handleImgError} />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-blue-800/70 to-blue-700/70"></div>
        </div>
        <div className="relative container-custom text-white">
          <button className="inline-flex items-center mb-6 text-blue-100 hover:text-white transition" onClick={() => navigate('/insights')}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Insights
          </button>
          <div className="mb-3 text-blue-100 text-sm uppercase tracking-wide">{data.category}</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{data.title}</h1>
          <div className="flex items-center space-x-6 text-blue-100">
            <div className="flex items-center"><User className="w-5 h-5 mr-2" />{data.author}</div>
            <div className="flex items-center"><Calendar className="w-5 h-5 mr-2" />{data.date}</div>
            <span className="px-2 py-1 bg-blue-500/20 text-blue-100 text-sm rounded">{data.readTime}</span>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-none">
          <div className="grid lg:grid-cols-2 gap-8">
            {data.content.map((p, i) => (
              <motion.div
                key={i}
                className="group p-5 rounded-xl border border-gray-100 bg-white shadow-sm"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: (i % 2) * 0.05 }}
                whileHover={{ y: -3, boxShadow: '0 12px 24px rgba(0,0,0,0.08)' }}
              >
                <motion.p
                  className="text-gray-800 text-lg leading-relaxed"
                  initial={{ opacity: 0.95 }}
                  whileHover={{ opacity: 1 }}
                >
                  {p}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default InsightDetail;


