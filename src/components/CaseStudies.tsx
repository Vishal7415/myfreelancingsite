import React from 'react';

const CaseStudies: React.FC = () => {
  const cases = [
    {
      title: 'Luxury Hotel Chain',
      industry: 'Hospitality',
      challenge: 'Missing 40% of booking inquiries after business hours',
      solution: 'AI chatbot for room bookings, restaurant reservations, and customer queries',
      results: ['35% increase in direct bookings', '24/7 customer support', '60% reduction in staff workload'],
      tech: 'WhatsApp + Website Chatbot',
      roi: '280% ROI in 3 months'
    },
    {
      title: 'EduTech Startup',
      industry: 'Education',
      challenge: 'Manual lead qualification taking 3-4 days per prospect',
      solution: 'AI automation for lead scoring, follow-ups, and demo scheduling',
      results: ['50% faster lead response', '40% increase in conversion rate', '20 hours saved weekly'],
      tech: 'CRM Integration + Email Automation',
      roi: '320% ROI in 2 months'
    },
    {
      title: 'Retail Business',
      industry: 'Retail',
      challenge: 'Inaccurate inventory forecasting leading to stockouts',
      solution: 'Custom ML model for demand prediction and inventory optimization',
      results: ['25% reduction in stockouts', '15% increase in sales', 'Better cash flow management'],
      tech: 'Predictive Analytics + Dashboard',
      roi: '450% ROI in 6 months'
    },
    {
      title: 'Professional Services',
      industry: 'Consulting',
      challenge: 'Website not converting visitors into qualified leads',
      solution: 'AI-powered website with personalized content and lead capture',
      results: ['3x increase in lead generation', '65% improvement in conversion rate', 'Better visitor engagement'],
      tech: 'AI Website + Lead Scoring',
      roi: '210% ROI in 1 month'
    }
  ];

  return (
    <section className="py-20 bg-gray-900" id="case-studies">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Real Results for</span>
            <span className="gradient-text"> Real Businesses</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            See how AI automation has transformed businesses like yours. 
            These aren't hypotheticals - they're actual client success stories.
          </p>
        </div>

        {/* Case studies grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {cases.map((caseStudy, index) => (
            <div 
              key={index}
              className="bg-gray-800/50 rounded-2xl p-8 border border-gray-700 card-hover group"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {caseStudy.title}
                  </h3>
                  <span className="inline-block bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full text-sm font-medium">
                    {caseStudy.industry}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-green-400 font-bold">{caseStudy.roi}</div>
                </div>
              </div>

              {/* Challenge */}
              <div className="mb-6">
                <h4 className="text-red-400 font-semibold mb-2 flex items-center">
                  <span className="mr-2">⚠️</span> Challenge
                </h4>
                <p className="text-gray-300">{caseStudy.challenge}</p>
              </div>

              {/* Solution */}
              <div className="mb-6">
                <h4 className="text-green-400 font-semibold mb-2 flex items-center">
                  <span className="mr-2">✅</span> Solution
                </h4>
                <p className="text-gray-300 mb-3">{caseStudy.solution}</p>
                <div className="bg-gray-900/50 rounded-lg px-4 py-2 border border-gray-600">
                  <span className="text-blue-400 text-sm font-medium">Tech Stack:</span>
                  <span className="text-gray-300 text-sm ml-2">{caseStudy.tech}</span>
                </div>
              </div>

              {/* Results */}
              <div>
                <h4 className="text-yellow-400 font-semibold mb-3 flex items-center">
                  <span className="mr-2">📈</span> Results
                </h4>
                <ul className="space-y-2">
                  {caseStudy.results.map((result, resultIndex) => (
                    <li key={resultIndex} className="flex items-center text-gray-300">
                      <span className="text-green-400 mr-2">✓</span>
                      {result}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-2xl p-12 border border-blue-500/30">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready for Your Own Success Story?
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Every business has unique challenges. Let's discuss how AI can solve yours 
            and deliver similar (or better) results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="btn-primary"
            >
              Schedule Strategy Call
            </button>
            <button 
              onClick={() => {
                // Create a sample case study PDF download
                const link = document.createElement('a');
                link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent('AI Automation Case Study\n\nClient: Sample Business\n\nChallenge: Manual processes consuming 40+ hours weekly\n\nSolution: Custom AI automation workflow\n\nResults:\n- 60% reduction in manual work\n- 24/7 automated operations\n- ROI achieved in 3 months\n\nContact Vishal Gour for your custom AI solution.');
                link.download = 'AI-Automation-Case-Study.txt';
                link.click();
              }}
              className="btn-secondary"
            >
              Download Case Study PDF
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
