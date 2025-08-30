import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { PhoneIcon, EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/outline';
import RGVSSLogo from "./RGVSS.jpg";


const Footer: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <footer className="bg-blue-900 text-white py-16" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Institution Info */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mr-3">
                <img src={RGVSSLogo} alt="RGVSS Logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Rajiv Gandhi Vidyapeeth</h3>
                <p className="text-blue-200">Shiksha Sansthan</p>
              </div>
            </div>
            <p className="text-blue-200 mb-6 leading-relaxed">
              Celebrating 25 years of educational excellence. We are committed to providing 
              quality education and nurturing future leaders through our three distinguished campuses.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-blue-800 rounded-lg flex items-center justify-center text-white hover:bg-blue-700 transition-colors"
              >
                <FaFacebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-800 rounded-lg flex items-center justify-center text-white hover:bg-blue-700 transition-colors"
              >
                <FaInstagram className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/917914612667"
                className="w-10 h-10 bg-blue-800 rounded-lg flex items-center justify-center text-white hover:bg-blue-700 transition-colors"
              >
                <FaWhatsapp className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-blue-200 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#institutions" className="text-blue-200 hover:text-white transition-colors">
                  Our Institutions
                </a>
              </li>
              <li>
                <a href="#affiliation" className="text-blue-200 hover:text-white transition-colors">
                  Affiliation & Recognition
                </a>
              </li>
              <li>
                <a href="#contact" className="text-blue-200 hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <button className="text-blue-200 hover:text-white transition-colors">
                  Admission Form
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Information</h4>
            <div className="space-y-4">
              <div className="flex items-center">
                <PhoneIcon className="h-5 w-5 text-yellow-400 mr-3" />
                <span className="text-blue-200">+91 79146 12667</span>
              </div>
              <div className="flex items-center">
                <EnvelopeIcon className="h-5 w-5 text-yellow-400 mr-3" />
                <span className="text-blue-200">rgvssamarwasi@gmail.com</span>
              </div>
              <div className="flex items-start">
                <MapPinIcon className="h-5 w-5 text-yellow-400 mr-3 mt-1" />
                <span className="text-blue-200">
                  Corporate Office<br />
                  Jaipur, Rajasthan
                </span>
              </div>
            </div>
          </div>
        </motion.div>


        {/* Bottom Bar */}
        <motion.div
          className="border-t border-blue-800 pt-8 mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-blue-200 text-sm mb-4 md:mb-0">
              © 2025 Rajiv Gandhi Vidyapeeth Shiksha Sansthan. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                Terms & Conditions
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors">
                Academic Calendar
              </a>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-blue-800">
            <p className="text-blue-300 text-sm">
              Affiliated with MDSU • Recognized by NCTE • RBSE Approved
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;