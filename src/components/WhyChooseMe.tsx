import React from 'react';

const WhyChooseMe: React.FC = () => {
  const reasons = [
    {
      title: 'Lightning Fast Delivery',
      description: 'Get your AI solution deployed in weeks, not months. Most projects go live within 14-21 days.',
      icon: '⚡',
      highlight: '2x faster than agencies'
    },
    {
      title: 'Business-Focused Approach',
      description: 'I don\'t just build tech - I solve business problems. Every solution is tied to your ROI and growth metrics.',
      icon: '🎯',
      highlight: 'ROI-driven development'
    },
    {
      title: 'Custom AI Implementation',
      description: 'No one-size-fits-all solutions. Each AI system is tailored to your specific business processes and goals.',
      icon: '🔧',
      highlight: '100% customized solutions'
    },
    {
      title: 'Ongoing Support & Optimization',
      description: 'AI needs evolve. I provide continuous monitoring, updates, and optimization to ensure peak performance.',
      icon: '🛡️',
      highlight: 'Lifetime support included'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800" id="why-choose-me">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Why Businesses Choose</span>
            <span className="gradient-text"> My AI Solutions</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Unlike agencies that overcharge and underdeliver, I provide direct access to AI expertise 
            that actually moves the needle for your business.
          </p>
        </div>

        {/* Reasons grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className="text-center group"
            >
              <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-2xl p-8 h-full border border-gray-700 card-hover">
                {/* Icon */}
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {reason.icon}
                </div>
                
                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-4">
                  {reason.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {reason.description}
                </p>
                
                {/* Highlight */}
                <div className="inline-block bg-blue-600/20 rounded-full px-4 py-2 border border-blue-500/30">
                  <span className="text-blue-400 font-semibold text-sm">
                    {reason.highlight}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison section */}
        <div className="bg-gray-800/50 rounded-2xl p-8 border border-gray-700">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            The Vishal Gour Advantage
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-green-400 text-3xl mb-4">✓</div>
              <h4 className="text-lg font-semibold text-white mb-2">Direct Expert Access</h4>
              <p className="text-gray-400 text-sm">
                Work directly with me, not junior developers or account managers
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-green-400 text-3xl mb-4">✓</div>
              <h4 className="text-lg font-semibold text-white mb-2">Fixed Pricing</h4>
              <p className="text-gray-400 text-sm">
                No surprise bills or hourly rates. Know your investment upfront.
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-green-400 text-3xl mb-4">✓</div>
              <h4 className="text-lg font-semibold text-white mb-2">Proven Results</h4>
              <p className="text-gray-400 text-sm">
                Every project includes performance guarantees and success metrics.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom stats */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-8 bg-gray-800/50 rounded-full px-8 py-4 border border-gray-700">
            <div>
              <div className="text-2xl font-bold gradient-text">50+</div>
              <div className="text-gray-400 text-sm">Happy Clients</div>
            </div>
            <div className="w-px h-12 bg-gray-600"></div>
            <div>
              <div className="text-2xl font-bold gradient-text">4.9/5</div>
              <div className="text-gray-400 text-sm">Client Rating</div>
            </div>
            <div className="w-px h-12 bg-gray-600"></div>
            <div>
              <div className="text-2xl font-bold gradient-text">100%</div>
              <div className="text-gray-400 text-sm">Project Success</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseMe;
