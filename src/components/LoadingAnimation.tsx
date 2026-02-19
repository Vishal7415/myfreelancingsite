import React, { useState, useEffect } from 'react';

interface LoadingAnimationProps {
  onComplete: () => void;
}

const LoadingAnimation: React.FC<LoadingAnimationProps> = ({ onComplete }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      onComplete();
    }, 2000); // 2 second loading animation

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 z-50 flex items-center justify-center">
      {/* Animated background */}
      <div className="absolute inset-0 gradient-mesh opacity-50"></div>
      
      {/* Loading content */}
      <div className="relative z-10 text-center">
        {/* AI-themed loader */}
        <div className="flex justify-center mb-8">
          <div className="ai-loader"></div>
        </div>
        
        {/* Animated text */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold gradient-text animate-pulse">
            Vishal Gour
          </h1>
          <p className="text-gray-400 text-lg">
            AI Solutions & Automation
          </p>
        </div>
        
        {/* Loading dots */}
        <div className="flex justify-center mt-8 space-x-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-3 h-3 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
        
        {/* Progress indicator */}
        <div className="mt-8 max-w-xs mx-auto">
          <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full animate-pulse" style={{ width: '70%' }}></div>
          </div>
        </div>
      </div>
      
      {/* Floating particles */}
      <div className="particles">
        <div className="particle" style={{ top: '20%', left: '10%', animationDelay: '0s' }}></div>
        <div className="particle" style={{ top: '60%', left: '80%', animationDelay: '3s' }}></div>
        <div className="particle" style={{ top: '30%', left: '60%', animationDelay: '6s' }}></div>
        <div className="particle" style={{ top: '80%', left: '20%', animationDelay: '9s' }}></div>
      </div>
    </div>
  );
};

export default LoadingAnimation;
