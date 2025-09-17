import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const TermsOfService: React.FC = () => {
  const navigate = useNavigate();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
            aria-label="Go back"
          >
            ← Back
          </button>
        </div>
        <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
        <p className="text-gray-600 mb-8">Last updated: September 16, 2025</p>

        <div className="prose prose-gray max-w-none">
          <p>
            These Terms of Service ("Terms") govern your access to and use of the websites,
            products, and services provided by Curiospry Technologies Private Limited
            ("Curiospry", "we", "us", or "our"). By accessing or using our services, you
            agree to be bound by these Terms.
          </p>

          <h2>1. Acceptance of Terms</h2>
          <p>
            By using our site and services, you confirm that you are at least the age of
            majority in your jurisdiction and have the authority to enter into these Terms.
          </p>

          <h2>2. Services</h2>
          <p>
            We provide consulting, engineering, and technology services. The scope, deliverables,
            timelines, and fees for any engagement are defined in the applicable statements of
            work or separate agreements.
          </p>

          <h2>3. Acceptable Use</h2>
          <ul>
            <li>Do not use our services for unlawful purposes.</li>
            <li>Do not attempt to disrupt or compromise service integrity or security.</li>
            <li>Do not infringe on the rights of others, including intellectual property rights.</li>
          </ul>

          <h2>4. Intellectual Property</h2>
          <p>
            All content, trademarks, logos, and intellectual property displayed on the site are
            owned by Curiospry or its licensors. You may not reproduce, distribute, or create
            derivative works without prior written consent.
          </p>

          <h2>5. Confidentiality</h2>
          <p>
            Any non-public information exchanged in the course of business shall be treated as
            confidential and used solely for the purpose for which it was disclosed.
          </p>

          <h2>6. Disclaimers</h2>
          <p>
            Our services are provided on an "as-is" and "as-available" basis without warranties of
            any kind, whether express or implied, including warranties of merchantability, fitness
            for a particular purpose, and non-infringement.
          </p>

          <h2>7. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, Curiospry shall not be liable for any
            indirect, incidental, special, consequential, or punitive damages, or any loss of
            profits or revenues.
          </p>

          <h2>8. Indemnification</h2>
          <p>
            You agree to indemnify and hold Curiospry and its affiliates harmless from any claims
            arising out of your use of the services or violation of these Terms.
          </p>

          <h2>9. Third-Party Links</h2>
          <p>
            Our site may contain links to third-party websites. We do not endorse and are not
            responsible for the content, products, or services of third parties.
          </p>

          <h2>10. Changes to Terms</h2>
          <p>
            We may update these Terms from time to time. Changes will be posted on this page with
            an updated "Last updated" date. Continued use constitutes acceptance of the changes.
          </p>

          <h2>11. Governing Law</h2>
          <p>
            These Terms are governed by the laws of India, without regard to its conflict of law
            principles. Disputes shall be subject to the exclusive jurisdiction of the courts in
            Bengaluru, Karnataka.
          </p>

          <h2>12. Contact Us</h2>
          <p>
            For questions about these Terms, contact us at contact@curiospry.com or at our
            registered office: Site No, 31, Miniarasappa Layout, Silicon Town, Electronic City,
            Bengaluru - 560100, Karnataka, India.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;


