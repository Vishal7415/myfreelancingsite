import React from 'react';

const AboutMe: React.FC = () => {
  return (
    <section className="py-20 bg-gray-800/50" id="about-me">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">About</span>
            <span className="gradient-text"> Vishal Gour</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Meet the AI expert who's transforming businesses across India with cutting-edge automation solutions.
          </p>
        </div>

        {/* About content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Photo section */}
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              {/* Main photo container */}
              <div className="w-80 h-80 md:w-96 md:h-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-blue-500/20">
                {/* Replace this div with your actual photo */}
                <div className="w-full h-full bg-gradient-to-br from-blue-600/20 to-cyan-600/20 flex items-center justify-center">
                  <img 
                    src="/vishal-photo.jpg" 
                    alt="Vishal Gour - AI Solutions Expert"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback to placeholder if image not found
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling?.classList.remove('hidden');
                    }}
                  />
                  {/* Fallback placeholder */}
                  <div className="hidden text-center">
                    <div className="text-6xl mb-4">👨‍💼</div>
                    <p className="text-gray-300">Vishal Gour</p>
                    <p className="text-gray-400 text-sm">AI Solutions Expert</p>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-600/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-cyan-600/20 rounded-full blur-xl"></div>
            </div>
          </div>

          {/* Text content */}
          <div className="space-y-6">
            {/* Introduction */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Your Partner in AI Transformation
              </h3>
              <p className="text-gray-300 leading-relaxed">
                I'm Vishal Gour, an AI Solutions & Automation Specialist passionate about helping 
                businesses leverage artificial intelligence to drive growth, efficiency, and innovation. 
                With expertise spanning chatbots, automation, machine learning, and data analytics, 
                I deliver solutions that solve real business problems.
              </p>
            </div>

            {/* Expertise areas */}
            <div>
              <h4 className="text-xl font-semibold text-white mb-4">
                Core Expertise
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center">
                  <span className="text-blue-400 mr-3">🤖</span>
                  <span className="text-gray-300">AI Chatbots</span>
                </div>
                <div className="flex items-center">
                  <span className="text-blue-400 mr-3">⚡</span>
                  <span className="text-gray-300">Process Automation</span>
                </div>
                <div className="flex items-center">
                  <span className="text-blue-400 mr-3">🧠</span>
                  <span className="text-gray-300">Machine Learning</span>
                </div>
                <div className="flex items-center">
                  <span className="text-blue-400 mr-3">📊</span>
                  <span className="text-gray-300">Data Analytics</span>
                </div>
              </div>
            </div>

            {/* Achievement stats */}
            <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-700">
              <h4 className="text-xl font-semibold text-white mb-4">
                Proven Track Record
              </h4>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-3xl font-bold gradient-text">50+</div>
                  <div className="text-gray-400 text-sm">Happy Clients</div>
                </div>
                <div>
                  <div className="text-3xl font-bold gradient-text">2Y+</div>
                  <div className="text-gray-400 text-sm">AI Experience</div>
                </div>
                <div>
                  <div className="text-3xl font-bold gradient-text">100%</div>
                  <div className="text-gray-400 text-sm">Success Rate</div>
                </div>
                <div>
                  <div className="text-3xl font-bold gradient-text">4.9/5</div>
                  <div className="text-gray-400 text-sm">Client Rating</div>
                </div>
              </div>
            </div>

            {/* Personal note */}
            <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-xl p-6 border border-blue-500/30">
              <h4 className="text-xl font-semibold text-white mb-3">
                Why I Do This
              </h4>
              <p className="text-gray-300 leading-relaxed">
                "I believe AI shouldn't be reserved for large corporations. My mission is to make 
                advanced AI solutions accessible to businesses of all sizes, helping them compete 
                and thrive in the digital age. Every project is personal - your success is my success."
              </p>
            </div>

            {/* CTA */}
            <div className="text-center md:text-left">
              <button 
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="btn-primary"
              >
                Let's Work Together
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
