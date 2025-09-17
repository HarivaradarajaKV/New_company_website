import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import ServiceDetail from './pages/ServiceDetail.tsx';
import SolutionDetail from './pages/SolutionDetail.tsx';
import IndustryDetail from './pages/IndustryDetail.tsx';
import InsightDetail from './pages/InsightDetail.tsx';
import Platforms from './pages/Platforms.tsx';
import InnovationLab from './pages/InnovationLab.tsx';
import IndustryNeeds from './pages/IndustryNeeds.tsx';
import PrivacyPolicy from './pages/PrivacyPolicy.tsx';
import TermsOfService from './pages/TermsOfService.tsx';
import './index.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/solutions/:slug" element={<SolutionDetail />} />
        <Route path="/:slug(ai-powered-analytics|cloud-first-architecture|zero-trust-security)" element={<SolutionDetail />} />
        <Route path="/industries/:slug" element={<IndustryDetail />} />
        <Route path="/insights/:slug" element={<InsightDetail />} />
        <Route path="/platforms" element={<Platforms />} />
        <Route path="/innovation-lab" element={<InnovationLab />} />
        <Route path="/industry-needs" element={<IndustryNeeds />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="*" element={<App />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
