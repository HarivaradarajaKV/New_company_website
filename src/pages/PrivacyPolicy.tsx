import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Shield, Eye, Lock, Database, Users, FileText, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PrivacyPolicy: React.FC = () => {
  const navigate = useNavigate();

  const sections = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Information We Collect",
      content: [
        "Personal Information: Name, email address, phone number, company details, and job title when you contact us or subscribe to our services.",
        "Usage Data: Information about how you interact with our website, including pages visited, time spent, and click patterns.",
        "Technical Data: IP address, browser type, device information, and cookies to improve your browsing experience.",
        "Communication Data: Records of correspondence when you reach out to us through contact forms or email."
      ]
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: "How We Use Your Information",
      content: [
        "Service Delivery: To provide our IT services, consulting, and technical solutions as requested.",
        "Communication: To respond to inquiries, send updates about our services, and provide customer support.",
        "Marketing: To send newsletters, industry insights, and information about our services (with your consent).",
        "Website Improvement: To analyze usage patterns and enhance our website functionality and user experience.",
        "Legal Compliance: To comply with applicable laws, regulations, and legal processes."
      ]
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Data Security",
      content: [
        "We implement industry-standard security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction.",
        "All data transmission is encrypted using SSL/TLS protocols to ensure secure communication.",
        "Access to personal information is restricted to authorized personnel who need it to perform their job functions.",
        "We regularly review and update our security practices to maintain the highest level of protection."
      ]
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Data Sharing",
      content: [
        "We do not sell, trade, or rent your personal information to third parties without your explicit consent.",
        "We may share information with trusted service providers who assist us in operating our website and conducting business, provided they agree to keep this information confidential.",
        "We may disclose information when required by law or to protect our rights, property, or safety, or that of our users or others.",
        "In case of a business merger, acquisition, or sale, your information may be transferred as part of the business assets."
      ]
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Your Rights",
      content: [
        "Access: You have the right to request access to the personal information we hold about you.",
        "Correction: You can request correction of any inaccurate or incomplete personal information.",
        "Deletion: You may request deletion of your personal information, subject to certain legal obligations.",
        "Portability: You can request a copy of your data in a structured, machine-readable format.",
        "Withdrawal of Consent: You can withdraw consent for marketing communications at any time."
      ]
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Cookies and Tracking",
      content: [
        "We use cookies and similar technologies to enhance your browsing experience and analyze website traffic.",
        "Essential cookies are necessary for the website to function properly and cannot be disabled.",
        "Analytics cookies help us understand how visitors interact with our website to improve performance.",
        "You can control cookie settings through your browser preferences, though this may affect website functionality."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <motion.header 
        className="bg-white shadow-sm border-b"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => navigate('/')}
                className="inline-flex items-center text-blue-600 hover:text-blue-700 transition-colors duration-200"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Home
              </button>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="w-8 h-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">Privacy Policy</h1>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Introduction */}
        <motion.section 
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="bg-white rounded-xl shadow-sm border p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Privacy Policy</h2>
            <p className="text-lg text-gray-600 mb-4">
              <strong>Effective Date:</strong> September 16, 2025
            </p>
            <p className="text-gray-700 leading-relaxed">
              At Curiospry Technologies, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              By using our website and services, you consent to the data practices described in this policy. If you do not agree with the terms of this Privacy Policy, please do not use our website or services.
            </p>
          </div>
        </motion.section>

        {/* Privacy Sections */}
        <div className="space-y-8">
          {sections.map((section, index) => (
            <motion.section
              key={index}
              className="bg-white rounded-xl shadow-sm border overflow-hidden group hover:shadow-md transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 + (index * 0.1) }}
              whileHover={{ y: -2 }}
            >
              <div className="p-8">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-blue-100 rounded-lg text-blue-600 mr-4 group-hover:bg-blue-200 transition-colors duration-300">
                    {section.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{section.title}</h3>
                </div>
                <div className="space-y-4">
                  {section.content.map((item, itemIndex) => (
                    <motion.div
                      key={itemIndex}
                      className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                      whileHover={{ x: 4 }}
                    >
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700 leading-relaxed">{item}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.section>
          ))}
        </div>

        {/* Contact Information */}
        <motion.section 
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg p-8 text-white">
            <div className="flex items-center mb-6">
              <Mail className="w-8 h-8 mr-4" />
              <h3 className="text-2xl font-bold">Questions About This Privacy Policy?</h3>
            </div>
            <p className="text-blue-100 mb-6 leading-relaxed">
              If you have any questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2">Email</h4>
                <p className="text-blue-100">contact@curiospry.com</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Phone</h4>
                <p className="text-blue-100">+91 7892979533, +91 9353069942</p>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-blue-500">
              <p className="text-blue-100 text-sm">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Effective Date" at the top of this policy.
              </p>
            </div>
          </div>
        </motion.section>
      </main>
    </div>
  );
};

export default PrivacyPolicy;
