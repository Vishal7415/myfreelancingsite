import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    
    // Create WhatsApp message
    const message = `*New Consultation Request*\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Email:* ${formData.email}\n*Message:* ${formData.message}\n\n*Source:* AI Freelancer Website`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp with pre-filled message
    window.open(whatsappUrl, '_blank');
    
    // Show success message
    alert('Thank you for your inquiry! I\'ll contact you within 24 hours to schedule your free consultation.');
    
    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="py-20 bg-gray-900" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Ready to Transform</span>
            <span className="gradient-text"> Your Business with AI?</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Let's discuss your specific challenges and explore how AI can help you achieve 
            your business goals faster. No pressure, just valuable insights.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact form */}
          <div>
            <div className="bg-gray-800/50 rounded-2xl p-8 border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-6">
                Schedule Your Free Consultation
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-300 font-medium mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-gray-300 font-medium mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    placeholder="+91-9876543210"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-300 font-medium mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-300 font-medium mb-2">
                    Tell me about your business challenges *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                    placeholder="E.g., I'm struggling with lead qualification and want to automate our follow-up process..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary text-lg"
                >
                  Book Free 30-Minute Strategy Call
                </button>

                <p className="text-gray-400 text-sm text-center">
                  <span className="text-green-400">✓</span> No obligation • 
                  <span className="text-green-400"> ✓</span> Immediate value • 
                  <span className="text-green-400"> ✓</span> Response within 24 hours
                </p>
              </form>
            </div>
          </div>

          {/* Contact information */}
          <div className="space-y-8">
            {/* Quick contact options */}
            <div className="bg-gray-800/50 rounded-2xl p-8 border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-6">
                Get in Touch Directly
              </h3>
              
              <div className="space-y-6">
                {/* WhatsApp */}
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-600/20 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-2xl">💬</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">WhatsApp</h4>
                    <a 
                      href="https://wa.me/917415062583"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      +91-7415062583
                    </a>
                    <p className="text-gray-400 text-sm">Get instant responses</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-2xl">📞</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Phone</h4>
                    <a 
                      href="tel:+917415062583"
                      className="text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      +91-7415062583
                    </a>
                    <p className="text-gray-400 text-sm">Mon-Sat, 9AM-7PM</p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-2xl">📍</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Location</h4>
                    <p className="text-gray-300">MP Nagar Zone 1, Bhopal</p>
                    <p className="text-gray-400 text-sm">Available for on-site meetings</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Response time info */}
            <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-2xl p-8 border border-blue-500/30">
              <h3 className="text-xl font-bold text-white mb-4">
                Why Wait? Your Competitors Are Already Using AI
              </h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <span className="text-green-400 mr-3">⚡</span>
                  <span className="text-gray-300">Response within 24 hours guaranteed</span>
                </div>
                <div className="flex items-center">
                  <span className="text-green-400 mr-3">🎯</span>
                  <span className="text-gray-300">Free AI opportunity assessment</span>
                </div>
                <div className="flex items-center">
                  <span className="text-green-400 mr-3">💡</span>
                  <span className="text-gray-300">Immediate actionable insights</span>
                </div>
                <div className="flex items-center">
                  <span className="text-green-400 mr-3">🚀</span>
                  <span className="text-gray-300">Start seeing results in weeks</span>
                </div>
              </div>
              
              <div className="mt-6">
                <a 
                  href="https://wa.me/917415062583?text=Hi%20Vishal,%20I'm%20interested%20in%20AI%20solutions%20for%20my%20business"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
                >
                  <span className="mr-2">💬</span>
                  Start WhatsApp Conversation
                </a>
              </div>
            </div>

            {/* Working hours */}
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <h4 className="text-white font-semibold mb-3">Working Hours</h4>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="text-blue-400">9:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-blue-400">10:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-gray-500">Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
