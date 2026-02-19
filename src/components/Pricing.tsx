import React from 'react';

interface Plan {
  name: string;
  description: string;
  price: number;
  originalPrice: number | null;
  popular: boolean;
  features: string[];
  notIncluded: string[];
  deliveryTime: string;
  idealFor: string;
}

const Pricing: React.FC = () => {
  const plans: Plan[] = [
    {
      name: 'AI Quick Start',
      description: 'Perfect for businesses wanting to try AI automation',
      price: 9999,
      originalPrice: 19999,
      popular: false,
      features: [
        'AI Chatbot for Website',
        'Basic Workflow Automation (1-2 tasks)',
        'Lead Capture System',
        'Email Auto-Responder',
        'Basic Analytics Dashboard',
        '2 Weeks Support',
        'Setup & Training Included'
      ],
      notIncluded: [
        'Custom ML Models',
        'Advanced Integrations',
        'Ongoing Optimization'
      ],
      deliveryTime: '3-5 days',
      idealFor: 'Small businesses, startups, first-time AI users'
    },
    {
      name: 'Business Automation',
      description: 'Comprehensive AI solution for growing businesses',
      price: 29999,
      originalPrice: 49999,
      popular: true,
      features: [
        'Everything in AI Quick Start, plus:',
        'Advanced Multi-Channel Chatbots',
        'Unlimited Workflow Automations',
        'CRM Integration (Salesforce, HubSpot, etc.)',
        'Custom AI-Powered Website',
        'Advanced Analytics & Reporting',
        'Predictive Lead Scoring',
        '3 Months Support & Optimization',
        'API Integrations',
        'Custom Training Sessions'
      ],
      notIncluded: [
        'Custom Machine Learning Models',
        'Dedicated Infrastructure'
      ],
      deliveryTime: '14-21 days',
      idealFor: 'Medium businesses, growing companies'
    },
    {
      name: 'Advanced AI & ML',
      description: 'Enterprise-grade AI solutions with custom machine learning',
      price: 79999,
      originalPrice: 129999,
      popular: false,
      features: [
        'Everything in Business Automation, plus:',
        'Custom Machine Learning Models',
        'Predictive Analytics Engine',
        'Advanced Data Processing Pipeline',
        'Custom AI Infrastructure',
        'Real-time Decision Making Systems',
        'Advanced Natural Language Processing',
        'Computer Vision Solutions (if needed)',
        '6 Months Premium Support',
        'Dedicated Infrastructure',
        'Custom API Development',
        'Performance Monitoring & Optimization',
        'Monthly Strategy Sessions'
      ],
      notIncluded: [],
      deliveryTime: '21-35 days',
      idealFor: 'Large enterprises, data-driven companies'
    }
  ];

  return (
    <section className="py-20 bg-gray-800/50" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Transparent Pricing for</span>
            <span className="gradient-text"> Every Business Size</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            No hidden fees, no surprise charges. Just clear pricing for AI solutions 
            that deliver measurable ROI. All prices are one-time investments.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative bg-gray-900/50 rounded-2xl border-2 ${
                plan.popular 
                  ? 'border-blue-500 shadow-2xl shadow-blue-500/20' 
                  : 'border-gray-700'
              } card-hover group`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-2 rounded-full text-sm font-semibold">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="p-8">
                {/* Plan name and description */}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="text-center mb-6">
                  <div className="flex items-baseline justify-center">
                    <span className="text-gray-400 text-sm mr-2">₹</span>
                    <span className="text-5xl font-bold gradient-text">
                      {plan.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {plan.originalPrice && (
                    <div className="mt-2">
                      <span className="text-gray-500 line-through text-sm">
                        ₹{plan.originalPrice!.toLocaleString('en-IN')}
                      </span>
                      <span className="text-green-400 text-sm ml-2">
                        Save ₹{(plan.originalPrice! - plan.price).toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}
                  <p className="text-gray-400 text-sm mt-2">One-time investment</p>
                </div>

                {/* Delivery time */}
                <div className="text-center mb-6">
                  <span className="inline-flex items-center bg-blue-600/20 text-blue-400 px-4 py-2 rounded-full text-sm">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {plan.deliveryTime} delivery
                  </span>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-4">What's Included:</h4>
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <span className="text-green-400 mr-3 mt-1 flex-shrink-0">✓</span>
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Not included */}
                {plan.notIncluded.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-gray-400 font-semibold mb-3">Not Included:</h4>
                    <ul className="space-y-2">
                      {plan.notIncluded.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start">
                          <span className="text-gray-500 mr-3 mt-1 flex-shrink-0">✗</span>
                          <span className="text-gray-500 text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Ideal for */}
                <div className="mb-8">
                  <span className="text-blue-400 text-sm font-medium">
                    Ideal for: {plan.idealFor}
                  </span>
                </div>

                {/* CTA button */}
                <button 
                  onClick={() => {
                    const element = document.getElementById('contact');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className={`w-full py-4 rounded-lg font-semibold transition-all duration-300 ${
                    plan.popular
                      ? 'btn-primary'
                      : 'btn-secondary'
                  }`}
                >
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom guarantee */}
        <div className="text-center bg-gray-900/50 rounded-2xl p-8 border border-gray-700">
          <h3 className="text-2xl font-bold text-white mb-4">
            100% Satisfaction Guarantee
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            I'm confident in my AI solutions. If you're not satisfied with the results within 
            30 days of deployment, I'll work with you until you are - no additional charges.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div>
              <div className="text-green-400 text-2xl mb-2">💰</div>
              <h4 className="text-white font-semibold mb-1">Clear Pricing</h4>
              <p className="text-gray-400 text-sm">No hidden fees or surprise charges</p>
            </div>
            <div>
              <div className="text-green-400 text-2xl mb-2">🎯</div>
              <h4 className="text-white font-semibold mb-1">Results Focused</h4>
              <p className="text-gray-400 text-sm">You pay for results, not promises</p>
            </div>
            <div>
              <div className="text-green-400 text-2xl mb-2">🤝</div>
              <h4 className="text-white font-semibold mb-1">Partnership Approach</h4>
              <p className="text-gray-400 text-sm">I succeed when you succeed</p>
            </div>
          </div>

          <div className="mt-8">
            <button 
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="btn-secondary"
            >
              Discuss Custom Pricing
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
