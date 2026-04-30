import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#contact', label: 'Kontakt' },
    { href: '#process', label: 'Prozess' },
    { href: '#features', label: 'Vorteile' },
    { href: '#examples', label: 'Beispiele' },
    { href: '#faq', label: 'FAQ' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-between h-32">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img 
              src="https://h2seblyd2i.ufs.sh/f/Lgy9kOJFUrBg2uf1bsx4HaSCFQ8ABNocybxUhkp967PR1I5z" 
              alt="WebseiteJetzt Logo" 
              className="h-32 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:flex-grow justify-center">
            <div className="flex items-center space-x-10">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-gray-300 hover:text-emerald-400 transition-colors duration-200 text-xl"
                >
                  {link.label}
                </a>
              ))}
              <Link 
                to="/datenschutz" 
                className="text-gray-300 hover:text-emerald-400 transition-colors duration-200 text-xl"
              >
                Datenschutz
              </Link>
              <Link 
                to="/impressum" 
                className="text-gray-300 hover:text-emerald-400 transition-colors duration-200 text-xl"
              >
                Impressum
              </Link>
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="bg-emerald-600 text-white px-8 py-4 rounded-md hover:bg-emerald-700 transition-colors duration-200 text-xl"
            >
              Jetzt starten
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-emerald-400 focus:outline-none p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-gray-900 shadow-lg border-t border-gray-800 md:hidden">
            <div className="px-4 py-3 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-gray-300 hover:text-emerald-400 transition-colors duration-200 text-xl py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Link 
                to="/datenschutz" 
                className="block text-gray-300 hover:text-emerald-400 transition-colors duration-200 text-xl py-2"
                onClick={() => setIsOpen(false)}
              >
                Datenschutz
              </Link>
              <Link 
                to="/impressum" 
                className="block text-gray-300 hover:text-emerald-400 transition-colors duration-200 text-xl py-2"
                onClick={() => setIsOpen(false)}
              >
                Impressum
              </Link>
              <a
                href="#contact"
                className="block bg-emerald-600 text-white px-8 py-4 rounded-md hover:bg-emerald-700 transition-colors duration-200 text-xl text-center mt-4"
                onClick={() => setIsOpen(false)}
              >
                Jetzt starten
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;