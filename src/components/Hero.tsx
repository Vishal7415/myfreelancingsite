import React, { useEffect, useState } from 'react';

const Hero: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 gradient-mesh"></div>
      
      {/* Floating AI shapes */}
      <div className="particles">
        <div className="particle" style={{ top: '20%', left: '10%', animationDelay: '0s' }}></div>
        <div className="particle" style={{ top: '60%', left: '80%', animationDelay: '3s' }}></div>
        <div className="particle" style={{ top: '30%', left: '60%', animationDelay: '6s' }}></div>
        <div className="particle" style={{ top: '80%', left: '20%', animationDelay: '9s' }}></div>
        <div className="particle" style={{ top: '10%', left: '40%', animationDelay: '12s' }}></div>
      </div>

      {/* Abstract floating shapes */}
      <div className="floating-shape w-32 h-32 bg-blue-600/10 rounded-full blur-2xl" style={{ top: '10%', right: '10%', animationDelay: '0s' }}></div>
      <div className="floating-shape w-48 h-48 bg-cyan-600/10 rounded-full blur-3xl" style={{ bottom: '20%', left: '5%', animationDelay: '5s' }}></div>
      <div className="floating-shape w-24 h-24 bg-purple-600/10 rounded-full blur-xl" style={{ top: '50%', right: '20%', animationDelay: '10s' }}></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center hero-mobile">
        <div className="space-y-6 md:space-y-8">
          {/* Credibility line with stagger */}
          <p className={`text-blue-400 font-semibold tracking-wide text-sm md:text-base ${isLoaded ? 'mobile-fade-in' : 'opacity-0'}`}>
            Trusted by 50+ Businesses Across India
          </p>
          
          {/* Main headline with word animation */}
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight">
            <div className={`text-white mb-2 mobile-text-xl ${isLoaded ? 'mobile-fade-in stagger-1' : 'opacity-0'}`}>
              Transform Your Business
            </div>
            <div className={`gradient-text mobile-text-xl ${isLoaded ? 'mobile-fade-in stagger-2' : 'opacity-0'}`}>
              With AI Automation
            </div>
          </h1>
          
          {/* Value proposition */}
          <p className={`text-lg md:text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed mobile-text-lg ${isLoaded ? 'mobile-fade-in stagger-3' : 'opacity-0'}`}>
            Stop losing customers to manual processes. Get custom AI solutions that 
            automate workflows, generate leads, and boost revenue while you sleep.
          </p>
          
          {/* CTA buttons with premium hover */}
          <div className={`flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mb-8 md:mb-12 ${isLoaded ? 'mobile-fade-in stagger-4' : 'opacity-0'}`}>
            <button 
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="btn-primary text-base md:text-lg premium-hover mobile-form-button"
            >
              Book Free Consultation
            </button>
            <button 
              onClick={() => {
                const element = document.getElementById('case-studies');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="btn-secondary text-base md:text-lg premium-hover mobile-form-button"
            >
              See My Work
            </button>
          </div>
          
          {/* Microcopy */}
          <p className={`text-gray-400 text-xs md:text-sm ${isLoaded ? 'mobile-fade-in stagger-5' : 'opacity-0'}`}>
            <span className="text-green-400">✓</span> 30-minute strategy call • 
            <span className="text-green-400">✓</span> No obligation • 
            <span className="text-green-400">✓</span> Immediate ROI insights
          </p>
        </div>
        
        {/* Social proof indicators with glow */}
        <div className={`mt-12 md:mt-16 grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto ${isLoaded ? 'mobile-fade-in stagger-5' : 'opacity-0'}`}>
          <div className="text-center glow-on-hover">
            <div className="text-2xl md:text-3xl font-bold gradient-text">500+</div>
            <div className="text-gray-400 text-xs md:text-sm mt-1">Hours Saved Monthly</div>
          </div>
          <div className="text-center glow-on-hover">
            <div className="text-2xl md:text-3xl font-bold gradient-text">40%</div>
            <div className="text-gray-400 text-xs md:text-sm mt-1">Avg. Revenue Increase</div>
          </div>
          <div className="text-center glow-on-hover">
            <div className="text-2xl md:text-3xl font-bold gradient-text">24/7</div>
            <div className="text-gray-400 text-xs md:text-sm mt-1">AI Support Available</div>
          </div>
        </div>
      </div>
      
      {/* Enhanced scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 scroll-indicator">
        <div className="flex flex-col items-center">
          <svg className="w-6 h-6 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
          <div className="w-1 h-8 bg-gradient-to-b from-blue-400 to-transparent rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
