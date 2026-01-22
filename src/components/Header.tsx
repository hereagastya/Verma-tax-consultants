import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled
        ? 'bg-white/95 backdrop-blur-md shadow-md'
        : 'bg-gradient-to-r from-green-600/95 to-green-700/95 backdrop-blur-sm'
        }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex-shrink-0">
            <h1
              className={`text-2xl font-bold transition-colors duration-300 ${isScrolled
                ? 'bg-gradient-to-r from-green-900 to-green-600 bg-clip-text text-transparent'
                : 'text-white'
                }`}
            >
              Verma Tax Consultants.<sup className="text-sm">®</sup>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className={`font-medium transition-colors relative group ${isScrolled
                ? 'text-gray-700 hover:text-gold-600'
                : 'text-white hover:text-gold-200'
                }`}
            >
              Home
              <span
                className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all group-hover:w-full ${isScrolled ? 'bg-gold-500' : 'bg-gold-400'
                  }`}
              ></span>
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className={`font-medium transition-colors relative group ${isScrolled
                ? 'text-gray-700 hover:text-blue-600'
                : 'text-white hover:text-blue-100'
                }`}
            >
              About
              <span
                className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all group-hover:w-full ${isScrolled ? 'bg-blue-600' : 'bg-white'
                  }`}
              ></span>
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className={`font-medium transition-colors relative group ${isScrolled
                ? 'text-gray-700 hover:text-gold-600'
                : 'text-white hover:text-gold-200'
                }`}
            >
              Testimonials
              <span
                className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all group-hover:w-full ${isScrolled ? 'bg-gold-500' : 'bg-gold-400'
                  }`}
              ></span>
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className={`font-medium transition-colors relative group ${isScrolled
                ? 'text-gray-700 hover:text-blue-600'
                : 'text-white hover:text-blue-100'
                }`}
            >
              Services
              <span
                className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all group-hover:w-full ${isScrolled ? 'bg-blue-600' : 'bg-white'
                  }`}
              ></span>
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className={`font-medium transition-colors relative group ${isScrolled
                ? 'text-gray-700 hover:text-blue-600'
                : 'text-white hover:text-blue-100'
                }`}
            >
              Contact
              <span
                className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all group-hover:w-full ${isScrolled ? 'bg-blue-600' : 'bg-white'
                  }`}
              ></span>
            </button>
          </div>

          {/* Right Side - CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => scrollToSection('contact')}
              className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-300 ${isScrolled
                ? 'bg-green-600 text-white hover:bg-green-700 shadow-md hover:shadow-lg'
                : 'bg-gold-400 text-green-950 hover:bg-gold-500 shadow-md hover:shadow-lg'
                }`}
            >
              Get in Touch
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className={`md:hidden transition-colors ${isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 animate-slide-up">
            <div className="flex flex-col space-y-3">
              <button
                onClick={() => scrollToSection('home')}
                className={`text-left py-2 font-medium transition-colors ${isScrolled
                  ? 'text-gray-700 hover:text-blue-600'
                  : 'text-white hover:text-blue-100'
                  }`}
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className={`text-left py-2 font-medium transition-colors ${isScrolled
                  ? 'text-gray-700 hover:text-blue-600'
                  : 'text-white hover:text-blue-100'
                  }`}
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className={`text-left py-2 font-medium transition-colors ${isScrolled
                  ? 'text-gray-700 hover:text-blue-600'
                  : 'text-white hover:text-blue-100'
                  }`}
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className={`text-left py-2 font-medium transition-colors ${isScrolled
                  ? 'text-gray-700 hover:text-gold-600'
                  : 'text-white hover:text-gold-200'
                  }`}
              >
                Testimonials
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className={`text-left py-2 font-medium transition-colors ${isScrolled
                  ? 'text-gray-700 hover:text-blue-600'
                  : 'text-white hover:text-blue-100'
                  }`}
              >
                Contact
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="mt-2 px-6 py-2.5 rounded-lg font-medium bg-green-600 text-white hover:bg-green-700 shadow-md transition-all"
              >
                Get in Touch
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
