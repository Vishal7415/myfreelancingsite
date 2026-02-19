import React from 'react';

const Logo: React.FC<{ size?: 'small' | 'medium' | 'large' }> = ({ size = 'medium' }) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-10 h-10',
    large: 'w-12 h-12'
  };

  return (
    <div className={`flex items-center ${sizeClasses[size]}`}>
      <img
        src="/vg.png"
        alt="Vishal Gour - AI Solutions & Automation Specialist"
        className={`w-full h-full object-contain ${size === 'large' ? 'drop-shadow-lg' : 'drop-shadow-md'}`}
        style={{
          background: 'transparent',
          mixBlendMode: 'normal',
          filter: 'brightness(1.1) contrast(1.1)'
        }}
      />
    </div>
  );
};

export default Logo;
