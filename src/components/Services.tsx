import React, { useEffect, useState } from 'react';

const Services: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('services');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: '🤖',
      title: 'AI Chatbots',
      problem: 'Missing customer inquiries after business hours?',
      solution: '24/7 intelligent chatbots that handle customer queries, book appointments, and qualify leads automatically.',
      benefits: ['Never miss a lead', 'Reduce support costs by 60%', 'Instant customer responses']
    },
    {
      icon: '⚡',
      title: 'AI Automations',
      problem: 'Manual tasks eating up your team\'s productivity?',
      solution: 'Custom workflow automation that handles repetitive tasks, data entry, and follow-ups without human intervention.',
      benefits: ['Save 20+ hours weekly', 'Zero human error', 'Scale operations effortlessly']
    },
    {
      icon: '🌐',
      title: 'AI-Powered Websites',
      problem: 'Website not converting visitors into customers?',
      solution: 'Smart websites with AI features that personalize user experience, optimize conversions, and generate leads.',
      benefits: ['2x conversion rates', 'Personalized user journeys', 'Real-time optimization']
    },
    {
      icon: '🧠',
      title: 'Custom ML Models',
      problem: 'Making business decisions without data insights?',
      solution: 'Tailored machine learning models that predict trends, analyze patterns, and provide actionable business intelligence.',
      benefits: ['Predictive analytics', 'Data-driven decisions', 'Competitive advantage']
    },
    {
      icon: '📊',
      title: 'Data & Analytics',
      problem: 'Swimming in data but drowning in insights?',
      solution: 'Comprehensive analytics solutions that transform raw data into clear, actionable business intelligence.',
      benefits: ['Real-time dashboards', 'Business KPIs tracking', 'Growth opportunity identification']
    }
  ];

  return (
    <section className="py-20 bg-gray-800/50" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header with reveal animation */}
        <div className={`text-center mb-16 ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">AI Solutions That Solve Real Problems</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Stop using generic tools. Get AI solutions built specifically for your business challenges.
          </p>
        </div>

        {/* Enhanced services grid with 3D effects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mobile-grid-single">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`service-card bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gray-700 hover:border-blue-500/50 glow-on-hover mobile-testimonial ${
                isVisible ? `fade-in-up stagger-${index + 1}` : 'opacity-0'
              }`}
              style={{ animationDelay: isVisible ? `${index * 0.1}s` : '0s' }}
            >
              {/* Icon with glow effect */}
              <div className="text-4xl md:text-5xl mb-4 md:mb-6 transform transition-transform duration-300 group-hover:scale-110">
                <div className="inline-block p-2 md:p-3 rounded-xl bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30">
                  {service.icon}
                </div>
              </div>
              
              {/* Title with gradient border on hover */}
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4 transition-all duration-300 group-hover:text-blue-400">
                {service.title}
              </h3>
              
              {/* Problem section */}
              <div className="mb-3 md:mb-4">
                <p className="text-red-400 font-semibold mb-2 flex items-center text-sm md:text-base">
                  <span className="mr-2">⚠️</span> The Problem:
                </p>
                <p className="text-gray-300 text-sm md:text-base">{service.problem}</p>
              </div>
              
              {/* Solution section */}
              <div className="mb-4 md:mb-6">
                <p className="text-green-400 font-semibold mb-2 flex items-center text-sm md:text-base">
                  <span className="mr-2">✅</span> The Solution:
                </p>
                <p className="text-gray-300 mb-3 text-sm md:text-base">{service.solution}</p>
                <div className="bg-gray-900/50 rounded-lg px-3 md:px-4 py-2 border border-gray-600">
                  <span className="text-blue-400 text-xs md:text-sm font-medium">Tech Stack: Custom AI Integration</span>
                </div>
              </div>
              
              {/* Benefits with enhanced styling */}
              <div>
                <p className="text-blue-400 font-semibold mb-3 text-sm md:text-base">Key Benefits:</p>
                <ul className="space-y-1 md:space-y-2">
                  {service.benefits.map((benefit, benefitIndex) => (
                    <li 
                      key={benefitIndex}
                      className={`flex items-center text-gray-300 text-sm md:text-base transform transition-all duration-300 hover:translate-x-2 ${
                        isVisible ? `fade-in-left stagger-${benefitIndex + 1}` : 'opacity-0'
                      }`}
                      style={{ animationDelay: isVisible ? `${(index * 0.1) + (benefitIndex * 0.05)}s` : '0s' }}
                    >
                      <span className="text-green-400 mr-2 md:mr-3 text-base md:text-lg">✓</span>
                      <span className="group-hover:text-blue-300 transition-colors duration-300">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive element */}
              <div className="mt-4 md:mt-6 text-center">
                <div className="inline-flex items-center text-blue-400 text-xs md:text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg className="w-3 h-3 md:w-4 md:h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5-5m5 5v11" />
                  </svg>
                  Explore Solution
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA with enhanced animation */}
        <div className={`text-center mt-12 md:mt-16 ${isVisible ? 'fade-in-up stagger-6' : 'opacity-0'}`}>
          <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-2xl p-6 md:p-8 border border-blue-500/30 glow-on-hover">
            <p className="text-gray-300 mb-4 md:mb-6 text-base md:text-lg">
              Don't see your exact need? I build custom AI solutions for unique business challenges.
            </p>
            <button 
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="btn-secondary premium-hover mobile-form-button"
            >
              Discuss Your Custom Solution
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
