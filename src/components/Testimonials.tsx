import React from 'react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      position: 'CEO',
      company: 'Sunrise Hotels Group',
      image: '👔',
      content: 'Vishal\'s AI chatbot solution transformed our hotel operations. We\'re now capturing 35% more bookings that were previously lost after business hours. The ROI was evident within the first month.',
      rating: 5,
      result: '35% increase in direct bookings'
    },
    {
      name: 'Priya Sharma',
      position: 'Founder',
      company: 'EdTech Solutions',
      image: '👩‍💼',
      content: 'The automation system Vishal built saved us 20+ hours per week on manual lead processing. Our conversion rate doubled, and we can now focus on what matters - teaching students.',
      rating: 5,
      result: '2x conversion rate improvement'
    },
    {
      name: 'Amit Patel',
      position: 'Operations Director',
      company: 'RetailMax Chain',
      image: '👨‍💼',
      content: 'I was skeptical about AI, but Vishal\'s predictive inventory model reduced our stockouts by 25% and increased sales. The implementation was seamless and the results speak for themselves.',
      rating: 5,
      result: '25% reduction in stockouts'
    },
    {
      name: 'Sarah Johnson',
      position: 'Marketing Head',
      company: 'Digital Agency',
      image: '👩‍💻',
      content: 'Our AI-powered website now generates 3x more qualified leads. Vishal understood our business needs perfectly and delivered a solution that exceeded expectations.',
      rating: 5,
      result: '3x increase in qualified leads'
    },
    {
      name: 'Michael Chen',
      position: 'Managing Partner',
      company: 'Consulting Firm',
      image: '👨‍💼',
      content: 'Vishal\'s AI automation streamlined our entire client onboarding process. What used to take days now happens in hours. Best investment we\'ve made this year.',
      rating: 5,
      result: '80% reduction in onboarding time'
    },
    {
      name: 'Anita Desai',
      position: 'Business Owner',
      company: 'Local Restaurant Chain',
      image: '👩‍🍳',
      content: 'The WhatsApp AI bot handles all our reservations and customer queries 24/7. Our staff can focus on food quality while AI handles customer service perfectly.',
      rating: 5,
      result: '24/7 customer service achieved'
    }
  ];

  return (
    <section className="py-20 bg-gray-900" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">What Business Leaders</span>
            <span className="gradient-text"> Say About Working With Me</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Don't just take my word for it. Here's what actual business owners and executives 
            have to say about their AI transformation journey.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-gray-800/50 rounded-2xl p-8 border border-gray-700 card-hover group"
            >
              {/* Rating */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">⭐</span>
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-gray-300 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </blockquote>

              {/* Result highlight */}
              <div className="bg-green-600/20 rounded-lg px-4 py-2 mb-6 border border-green-500/30">
                <span className="text-green-400 font-semibold text-sm">
                  📈 {testimonial.result}
                </span>
              </div>

              {/* Author */}
              <div className="flex items-center">
                <div className="text-4xl mr-4">{testimonial.image}</div>
                <div>
                  <div className="text-white font-semibold">{testimonial.name}</div>
                  <div className="text-gray-400 text-sm">{testimonial.position}</div>
                  <div className="text-blue-400 text-sm">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social proof section */}
        <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-2xl p-12 border border-blue-500/30">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              Join 50+ Businesses Already Using AI to Grow
            </h3>
            <p className="text-xl text-gray-300 mb-8">
              From startups to established enterprises, businesses trust me to deliver 
              AI solutions that drive real business results.
            </p>
          </div>

          {/* Trust indicators */}
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">50+</div>
              <div className="text-gray-400">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">4.9/5</div>
              <div className="text-gray-400">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">100%</div>
              <div className="text-gray-400">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">2Y+</div>
              <div className="text-gray-400">AI Experience</div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <button 
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="btn-primary"
            >
              Schedule Your Consultation
            </button>
            <p className="text-gray-400 text-sm mt-4">
              30-minute strategy call • No obligation • Immediate value
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
