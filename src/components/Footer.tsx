import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    'AI Chatbots',
    'AI Automations',
    'AI-Powered Websites',
    'Custom ML Models',
    'Data & Analytics'
  ];

  const companyLinks = [
    'About Me',
    'Case Studies',
    'Process',
    'Testimonials',
    'Contact'
  ];

  const legalLinks = [
    'Privacy Policy',
    'Terms of Service',
    'Refund Policy'
  ];

  const handleLegalLinkClick = (link: string) => {
    // Create content for legal documents
    const legalContent = {
      'Privacy Policy': `Privacy Policy for Vishal Gour AI Solutions

Last updated: ${new Date().toLocaleDateString()}

Data Collection:
- We collect only necessary information for consultation purposes
- Personal data is stored securely and never shared with third parties
- Contact forms are used solely for business communication

Data Usage:
- Information is used to provide AI solutions and services
- We may contact you regarding your inquiry and related services
- No marketing communications without explicit consent

Data Protection:
- All data is encrypted and protected with industry-standard security
- You can request data deletion at any time
- We comply with applicable data protection regulations

Contact for privacy concerns: vishal@example.com`,
      
      'Terms of Service': `Terms of Service for Vishal Gour AI Solutions

Last updated: ${new Date().toLocaleDateString()}

Services:
- AI consultation and implementation services
- Custom automation solutions
- Website development with AI features

Payment Terms:
- 50% advance payment for all projects
- Remaining 50% upon project completion
- All payments are non-refundable after service delivery

Project Timeline:
- Project timelines are estimates based on scope
- Delays due to client feedback may extend timeline
- Rush delivery available at additional cost

Client Responsibilities:
- Provide necessary information and access in timely manner
- Respond to feedback requests within agreed timeframe
- Test deliverables and provide acceptance

Limitation of Liability:
- Maximum liability limited to project cost
- Not responsible for third-party service failures
- No guarantees for specific business outcomes

Contact for questions: vishal@example.com`,
      
      'Refund Policy': `Refund Policy for Vishal Gour AI Solutions

Last updated: ${new Date().toLocaleDateString()}

Consultation Fees:
- Initial consultation is completely free
- No obligation to proceed after consultation

Project Payments:
- 50% advance payment is non-refundable once work begins
- Remaining 50% refundable if project not completed within agreed timeframe
- No refunds for completed projects

Refund Conditions:
- Refund requests must be made within 7 days of payment
- Valid reasons for refund include:
  * Project not started within agreed timeframe
  * Significant deviation from agreed scope
  * Failure to deliver promised features

Non-Refundable Items:
- Consultation fees (always free)
- Third-party software licenses
- Completed work and deliverables
- Custom development work

Refund Process:
- Submit refund request in writing with detailed explanation
- Refunds processed within 14 business days
- Refunds issued to original payment method

Contact for refund requests: vishal@example.com`
    };

    // Create and display the legal content
    const content = legalContent[link as keyof typeof legalContent];
    if (content) {
      const newWindow = window.open('', '_blank', 'width=800,height=600,scrollbars=yes');
      if (newWindow) {
        newWindow.document.write(`
          <html>
            <head>
              <title>${link} - Vishal Gour AI Solutions</title>
              <style>
                body { font-family: Arial, sans-serif; padding: 20px; line-height: 1.6; }
                h1 { color: #3b82f6; }
                h2 { color: #1f2937; margin-top: 20px; }
              </style>
            </head>
            <body>
              <h1>${link}</h1>
              <pre style="white-space: pre-wrap; font-family: inherit;">${content}</pre>
              <button onclick="window.close()" style="margin-top: 20px; padding: 10px 20px; background: #3b82f6; color: white; border: none; border-radius: 5px; cursor: pointer;">Close</button>
            </body>
          </html>
        `);
        newWindow.document.close();
      }
    }
  };

  return (
    <footer className="bg-gray-950 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-12">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Brand section */}
            <div className="md:col-span-1">
              <div className="flex items-center mb-4">
                <Logo size="large" />
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                AI Solutions & Automation Specialist helping businesses leverage 
                artificial intelligence for growth and efficiency.
              </p>
              
              {/* Social links */}
              <div className="flex space-x-4">
                <a 
                  href="https://linkedin.com/in/vishalgour"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-blue-400 hover:bg-blue-600/20 transition-all duration-300"
                >
                  <span className="text-lg">in</span>
                </a>
                <a 
                  href="https://wa.me/917415062583"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-green-400 hover:bg-green-600/20 transition-all duration-300"
                >
                  <span className="text-lg">💬</span>
                </a>
                <a 
                  href="mailto:vishalgour@example.com"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-blue-400 hover:bg-blue-600/20 transition-all duration-300"
                >
                  <span className="text-lg">✉️</span>
                </a>
              </div>
            </div>

            {/* Services section */}
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2">
                {services.map((service, index) => (
                  <li key={index}>
                    <a 
                      href="#services"
                      className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
                    >
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company section */}
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {companyLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact info section */}
            <div>
              <h4 className="text-white font-semibold mb-4">Get in Touch</h4>
              <div className="space-y-3">
                <div className="flex items-center">
                  <span className="text-blue-400 mr-3">📞</span>
                  <a 
                    href="tel:+917415062583"
                    className="text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    +91-7415062583
                  </a>
                </div>
                <div className="flex items-center">
                  <span className="text-green-400 mr-3">💬</span>
                  <a 
                    href="https://wa.me/917415062583"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-green-400 transition-colors"
                  >
                    WhatsApp
                  </a>
                </div>
                <div className="flex items-center">
                  <span className="text-purple-400 mr-3">📍</span>
                  <span className="text-gray-400">
                    MP Nagar Zone 1, Bhopal
                  </span>
                </div>
              </div>

              {/* CTA button */}
              <div className="mt-6">
                <button 
                  onClick={() => {
                    const element = document.getElementById('contact');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="btn-primary text-sm px-6 py-3"
                >
                  Schedule Consultation
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Copyright */}
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} Vishal Gour. All rights reserved.
            </div>

            {/* Legal links */}
            <div className="flex space-x-6">
              {legalLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => handleLegalLinkClick(link)}
                  className="text-gray-400 hover:text-blue-400 text-sm transition-colors duration-300 bg-transparent border-none cursor-pointer"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              Trusted by 50+ businesses across India
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <span className="text-green-400 mr-2">🔒</span>
                <span className="text-gray-400 text-sm">SSL Secured</span>
              </div>
              <div className="flex items-center">
                <span className="text-blue-400 mr-2">✓</span>
                <span className="text-gray-400 text-sm">GDPR Compliant</span>
              </div>
              <div className="flex items-center">
                <span className="text-purple-400 mr-2">🏆</span>
                <span className="text-gray-400 text-sm">Award Winning</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
