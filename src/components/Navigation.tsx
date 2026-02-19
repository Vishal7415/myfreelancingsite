import React, { useState, useEffect } from 'react';
import Logo from './Logo';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about-me' },
    { name: 'Services', href: '#services' },
    { name: 'Why Me', href: '#why-choose-me' },
    { name: 'Case Studies', href: '#case-studies' },
    { name: 'Process', href: '#process' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-gray-900/95 backdrop-blur-md border-b border-gray-800 shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo with hover effect */}
          <a 
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#hero');
            }}
            className="flex items-center group"
          >
            <Logo size="medium" />
            <span className="ml-3 text-lg md:text-2xl font-bold gradient-text transition-all duration-300 group-hover:scale-105">
              Vishal Gour
            </span>
          </a>

          {/* Desktop navigation with animated underlines */}
          <div className="hidden md:block">
            <div className="ml-6 md:ml-10 flex items-baseline space-x-4 md:space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="nav-link text-gray-300 hover:text-blue-400 px-2 md:px-3 py-2 text-sm md:text-base font-medium transition-all duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Enhanced CTA button */}
          <div className="hidden md:block">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
              className="btn-primary text-sm px-4 md:px-6 py-2 premium-hover"
            >
              Book Consultation
            </a>
          </div>

          {/* Enhanced mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-400 hover:text-white p-3 md:p-2 transition-all duration-300 transform hover:scale-110"
            >
              {isMobileMenuOpen ? (
                <svg className="h-5 w-5 md:h-6 md:w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5 md:h-6 md:w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Enhanced mobile menu with slide animation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-gray-900/95 backdrop-blur-md border-t border-gray-800 animate-slide-up">
            <div className="px-2 md:px-4 pt-2 pb-3 space-y-1">
              {navLinks.map((link, index) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className={`nav-link text-gray-300 hover:text-blue-400 block px-2 md:px-3 py-2 md:py-3 text-base md:text-base font-medium transition-all duration-300 ${
                    index === 0 ? 'mobile-fade-in stagger-1' : 
                    index === 1 ? 'mobile-fade-in stagger-2' : 
                    index === 2 ? 'mobile-fade-in stagger-3' : 
                    index === 3 ? 'mobile-fade-in stagger-4' : 
                    index === 4 ? 'mobile-fade-in stagger-5' : 
                    index === 5 ? 'mobile-fade-in stagger-6' : 'mobile-fade-in'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 md:pt-4 pb-2 md:pb-3">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#contact');
                  }}
                  className="btn-primary text-sm w-full premium-hover mobile-form-button"
                >
                  Book Consultation
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
