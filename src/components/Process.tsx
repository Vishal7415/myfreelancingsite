import React from 'react';

const Process: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Discovery & Strategy',
      description: 'We dive deep into your business challenges, goals, and current processes to identify the highest-impact AI opportunities.',
      duration: '1-2 days',
      deliverables: ['AI opportunity assessment', 'ROI projections', 'Technical roadmap']
    },
    {
      number: '02',
      title: 'Solution Design',
      description: 'I create a detailed blueprint of your AI solution, including architecture, data requirements, and integration points.',
      duration: '2-3 days',
      deliverables: ['Technical specifications', 'Data flow diagrams', 'Integration plan']
    },
    {
      number: '03',
      title: 'Development & Testing',
      description: 'Your custom AI solution is built, tested rigorously, and refined based on real-world scenarios.',
      duration: '7-14 days',
      deliverables: ['Working AI solution', 'Test results', 'Documentation']
    },
    {
      number: '04',
      title: 'Deployment & Training',
      description: 'Seamless deployment to your environment with comprehensive training for your team to use and maintain the system.',
      duration: '1-2 days',
      deliverables: ['Live deployment', 'Team training', 'User manuals']
    },
    {
      number: '05',
      title: 'Optimization & Support',
      description: 'Continuous monitoring, performance optimization, and ongoing support to ensure maximum ROI and reliability.',
      duration: 'Ongoing',
      deliverables: ['Performance reports', 'Regular updates', 'Priority support']
    }
  ];

  return (
    <section className="py-20 bg-gray-800/50" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">From Idea to</span>
            <span className="gradient-text"> AI Implementation</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A transparent, efficient process that delivers results in weeks, not months. 
            No surprises, no delays - just predictable AI success.
          </p>
        </div>

        {/* Process timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-600 to-cyan-600 hidden md:block"></div>
          
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div 
                key={index}
                className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-blue-600 rounded-full border-4 border-gray-900 hidden md:flex items-center justify-center z-10">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                
                {/* Content */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <div className="bg-gray-900/50 rounded-2xl p-8 border border-gray-700 card-hover">
                    {/* Step number and title */}
                    <div className="flex items-center mb-4 md:justify-end">
                      <span className="text-4xl font-bold gradient-text mr-4">{step.number}</span>
                      <h3 className="text-2xl font-bold text-white">{step.title}</h3>
                    </div>
                    
                    {/* Description */}
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {step.description}
                    </p>
                    
                    {/* Duration */}
                    <div className="mb-6">
                      <span className="inline-flex items-center bg-blue-600/20 text-blue-400 px-4 py-2 rounded-full text-sm font-medium">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {step.duration}
                      </span>
                    </div>
                    
                    {/* Deliverables */}
                    <div>
                      <h4 className="text-green-400 font-semibold mb-3">Key Deliverables:</h4>
                      <ul className="space-y-2">
                        {step.deliverables.map((deliverable, deliverableIndex) => (
                          <li key={deliverableIndex} className="flex items-center text-gray-300">
                            <span className="text-green-400 mr-2">✓</span>
                            {deliverable}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                
                {/* Empty space for alternating layout */}
                <div className="hidden md:block w-5/12"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom guarantee */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-2xl p-8 border border-green-500/30">
            <h3 className="text-2xl font-bold text-white mb-4">
              My Process Guarantee
            </h3>
            <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              <div>
                <div className="text-green-400 text-2xl mb-2">🎯</div>
                <h4 className="text-white font-semibold mb-1">Clear Timeline</h4>
                <p className="text-gray-300 text-sm">Fixed delivery dates with no surprises</p>
              </div>
              <div>
                <div className="text-green-400 text-2xl mb-2">💰</div>
                <h4 className="text-white font-semibold mb-1">Transparent Pricing</h4>
                <p className="text-gray-300 text-sm">No hidden costs or surprise invoices</p>
              </div>
              <div>
                <div className="text-green-400 text-2xl mb-2">🔒</div>
                <h4 className="text-white font-semibold mb-1">Results Guaranteed</h4>
                <p className="text-gray-300 text-sm">Or I work until you're satisfied</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
