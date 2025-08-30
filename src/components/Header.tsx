import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import RGVSSLogo from "./RGVSS.jpg";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo + Name */}
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-white border border-gray-300">
              <img
                src={RGVSSLogo}
                alt="RGVSS Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block leading-tight">
              <h1 className="text-lg font-bold text-blue-900">
                Rajiv Gandhi Vidyapeeth
              </h1>
              <p className="text-sm text-gray-600 font-medium -mt-1">
                Shiksha Sansthan
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-6 font-medium">
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-700 hover:text-blue-900 transition"
            >
              About Us
            </button>
            
          <button
  onClick={() => scrollToSection('campuses')}
  className="text-gray-700 hover:text-blue-900 transition"
>
  Our Institutions
</button>
            <button
              onClick={() => scrollToSection('affiliation')}
              className="text-gray-700 hover:text-blue-900 transition"
            >
              Affiliation & Recognition
            </button>
            
            <button
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-blue-900 transition"
            >
              Contact Us
            </button>
          </nav>

          {/* ERP + Mobile Menu Icon */}
          <div className="flex items-center space-x-4">
            <motion.a
              href="https://erp.rgvss.in/user/index"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-md font-semibold shadow-sm transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ERP Login
            </motion.a>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden focus:outline-none"
            >
              {isMenuOpen ? (
                <XMarkIcon className="w-6 h-6 text-gray-800" />
              ) : (
                <Bars3Icon className="w-6 h-6 text-gray-800" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.3 }}
            className="md:hidden mt-2 border-t border-gray-200 pt-3 pb-4"
          >
            <div className="flex flex-col space-y-3 px-4">
              <button
                onClick={() => scrollToSection('about')}
                className="text-left text-gray-700 hover:text-blue-900 font-medium"
              >
                About Us
              </button>
              <button
                onClick={() => scrollToSection('campuses')}
                className="text-left text-gray-700 hover:text-blue-900 font-medium"
              >
                Our Institutions
              </button>
              <button
                onClick={() => scrollToSection('affiliation')}
                className="text-left text-gray-700 hover:text-blue-900 font-medium"
              >
                Affiliation & Recognition
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-left text-gray-700 hover:text-blue-900 font-medium"
              >
                Contact Us
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
