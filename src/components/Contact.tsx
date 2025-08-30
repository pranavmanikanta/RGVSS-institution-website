import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  PhoneIcon, 
  EnvelopeIcon, 
  MapPinIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';
import { FaFacebook, FaInstagram, FaWhatsapp, FaLinkedin, FaYoutube } from 'react-icons/fa';

const Contact = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  
  type CampusKey = 'amarwasi' | 'todaraisingh' | 'kookar';

  interface Campus {
    name: string;
    location: string;
    coordinates: { lat: number; lng: number };
    description: string;
    phone: string;
    email: string;
    mapLink: string;
  }

  const [selectedCampus, setSelectedCampus] = useState<CampusKey>('amarwasi');

  const campusData: Record<CampusKey, Campus> = {
    amarwasi: {
      name: 'Amarwasi Campus',
      location: 'Amarwasi, Rajasthan',
      coordinates: { lat: 26.0173, lng: 75.8064 },
      description: 'Our main campus with comprehensive facilities',
      phone: '+91 70146 12667',
      email: 'rgvssamarwasi@gmail.com',
      mapLink: 'https://share.google/ln63nLTXQPAX4NYNC'
    },
    todaraisingh: {
      name: 'Todaraisingh Campus', 
      location: 'Todaraisingh, Rajasthan',
      coordinates: { lat: 26.0269, lng: 75.4849 },
      description: 'Modern facilities with advanced laboratories',
      phone: '+91 70146 12668',
      email: 'todaraisingh@rgvs.edu',
      mapLink: 'https://share.google/tRoYUu2eV3vcJGBcm'
    },
    kookar: {
      name: 'Kookar Campus',
      location: 'Kookar, Rajasthan', 
      coordinates: { lat: 25.9876, lng: 75.6543 },
      description: 'Specialized programs and research facilities',
      phone: '+91 70146 12669',
      email: 'kookar@rgvs.edu',
      mapLink: 'https://share.google/KuB2taZqMSfDxsTJu'
    }
  };

  const handleWhatsAppChat = () => {
    const whatsappUrl = 'https://wa.me/917014612667';
    window.open(whatsappUrl, '_blank');
  };

  const handleWhatsAppChannel = () => {
    const channelUrl = 'https://whatsapp.com/channel/0029Vb6U0Ft7dmeZrl6aQW18';
    window.open(channelUrl, '_blank');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSuccess(false);

    // Basic validation
    if (!formData.name.trim() || !formData.phone.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill in all required fields');
      setIsSubmitting(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      setIsSubmitting(false);
      return;
    }

    // Phone validation (basic)
    const phoneRegex = /^[+]?[\d\s\-\(\)]{10,}$/;
    if (!phoneRegex.test(formData.phone)) {
      setError('Please enter a valid phone number');
      setIsSubmitting(false);
      return;
    }

    try {
      // Create email content
      const subject = `Contact Form Submission from ${formData.name}`;
      const body = `Name: ${formData.name}%0D%0APhone: ${formData.phone}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
      
      // Open default email client
      const mailtoUrl = `mailto:rgvssamarwasi@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
      window.location.href = mailtoUrl;
      
      setSuccess(true);
      setFormData({ name: '', phone: '', email: '', message: '' });
      
      // Auto-hide success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000);
      
    } catch (err) {
      setError('Failed to send message. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof typeof formData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const contactInfo = [
    {
      icon: PhoneIcon,
      title: 'Phone',
      value: '+91 70146 12667',
      action: 'tel:+917014612667',
    },
    {
      icon: EnvelopeIcon,
      title: 'Email',
      value: 'rgvssamarwasi@gmail.com',
      action: 'mailto:rgvssamarwasi@gmail.com',
    },
    {
      icon: MapPinIcon,
      title: 'Corporate Office',
      value: 'Jaipur, Rajasthan',
      action: '#',
    },
    {
      icon: ChatBubbleLeftRightIcon,
      title: 'WhatsApp',
      value: 'Click to Chat',
      action: 'https://wa.me/917014612667',
    },
  ];

  const socialMediaLinks = [
    {
      name: 'Facebook',
      icon: FaFacebook,
      url: 'https://www.facebook.com/profile.php?id=61578183277669',
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      name: 'Instagram',
      icon: FaInstagram,
      url: 'https://www.instagram.com/rajivgandhishikshasansthan/',
      color: 'bg-pink-600 hover:bg-pink-700'
    },
    {
      name: 'WhatsApp',
      icon: FaWhatsapp,
      url: 'https://wa.me/917014612667',
      color: 'bg-green-600 hover:bg-green-700'
    },
    {
      name: 'LinkedIn',
      icon: FaLinkedin,
      url: 'https://www.linkedin.com/in/rgvss/',
      color: 'bg-blue-800 hover:bg-blue-900'
    },
    {
      name: 'YouTube',
      icon: FaYoutube,
      url: 'https://www.youtube.com/@rgvssamarwasi8102',
      color: 'bg-red-600 hover:bg-red-700'
    }
  ];

  const InteractiveMap = ({ campus }: { campus: Campus }) => {
    const { coordinates, mapLink } = campus;
    
    return (
      <div className="relative w-full h-96 bg-gradient-to-br from-blue-50 to-green-50 rounded-xl overflow-hidden border-2 border-gray-200">
        {/* Map Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-gradient-to-br from-green-200 via-blue-200 to-purple-200"></div>
        </div>
        
        {/* Grid Lines */}
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-8 grid-rows-6 h-full w-full">
            {Array.from({ length: 48 }).map((_, i) => (
              <div key={i} className="border border-gray-400"></div>
            ))}
          </div>
        </div>
        
        {/* Location Marker */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="w-8 h-8 bg-red-600 rounded-full border-4 border-white shadow-lg animate-pulse"></div>
            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-white px-3 py-1 rounded-lg shadow-lg border">
              <div className="text-xs font-semibold text-gray-800">{campus.name}</div>
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white"></div>
            </div>
          </div>
        </div>
        
        {/* Ripple Animation */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-16 h-16 bg-red-400 rounded-full opacity-30 animate-ping"></div>
        </div>
        
        {/* Map Controls */}
        <div className="absolute bottom-4 right-4 space-y-2">
          <button
            onClick={() => window.open(mapLink, '_blank')}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-blue-700 transition-colors text-sm font-semibold flex items-center gap-2"
            aria-label={`Get directions to ${campus.name}`}
          >
            <MapPinIcon className="w-4 h-4" />
            Get Directions
          </button>
          <button
            onClick={() => window.open(`https://maps.google.com/?q=${coordinates.lat},${coordinates.lng}`, '_blank')}
            className="bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-green-700 transition-colors text-sm font-semibold block w-full"
            aria-label={`View ${campus.name} in Google Maps`}
          >
            View in Google Maps
          </button>
        </div>
        
        {/* Coordinates Display */}
        <div className="absolute top-4 left-4 bg-white bg-opacity-90 px-3 py-2 rounded-lg">
          <div className="text-xs text-gray-600">
            <div>Lat: {coordinates.lat}</div>
            <div>Lng: {coordinates.lng}</div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="contact" className="py-20 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
            Contact Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get in touch with us for admissions, inquiries, or any assistance you need
          </p>
        </motion.div>

        {/* WhatsApp Options */}
        <motion.div
          className="grid md:grid-cols-2 gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {/* Direct WhatsApp Chat */}
          <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 text-center">
            <h3 className="text-lg font-semibold text-green-800 mb-3">
              Chat with us instantly!
            </h3>
            <p className="text-green-700 mb-4 text-sm">
              Get quick answers to your questions via WhatsApp
            </p>
            <motion.button
              onClick={handleWhatsAppChat}
              className="inline-flex items-center justify-center bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              aria-label="Start WhatsApp chat"
            >
              <FaWhatsapp className="mr-2 h-5 w-5" />
              Start WhatsApp Chat
            </motion.button>
          </div>

          {/* WhatsApp Channel */}
          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 text-center">
            <h3 className="text-lg font-semibold text-blue-800 mb-3">
              Join Our WhatsApp Channel
            </h3>
            <p className="text-blue-700 mb-4 text-sm">
              Stay updated with latest announcements and news
            </p>
            <motion.button
              onClick={handleWhatsAppChannel}
              className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              aria-label="Join WhatsApp channel"
            >
              <FaWhatsapp className="mr-2 h-5 w-5" />
              Join Channel
            </motion.button>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-blue-900 mb-8">Get in Touch</h3>
            
            {/* Contact Cards */}
            <div className="space-y-6 mb-8">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.action}
                  className="flex items-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  aria-label={`${item.title}: ${item.value}`}
                >
                  <div className="w-12 h-12 bg-blue-900 rounded-lg flex items-center justify-center mr-4 group-hover:bg-blue-800 transition-colors">
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{item.title}</h4>
                    <p className="text-gray-600">{item.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Media */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <h4 className="text-lg font-semibold text-blue-900 mb-4">Follow Us</h4>
              <div className="flex flex-wrap gap-3">
                {socialMediaLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 rounded-lg flex items-center justify-center text-white transition-colors ${social.color}`}
                    title={social.name}
                    aria-label={`Visit our ${social.name} page`}
                  >
                    <social.icon className="h-6 w-6" />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="bg-gray-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-blue-900 mb-6">Send us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-50 border border-red-200 rounded-lg p-3"
                    role="alert"
                  >
                    <p className="text-sm text-red-600">{error}</p>
                  </motion.div>
                )}
                
                {success && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-50 border border-green-200 rounded-lg p-3"
                    role="alert"
                  >
                    <p className="text-sm text-green-600">
                      Thank you for your message! Your email client should open shortly.
                    </p>
                  </motion.div>
                )}

                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleInputChange('name')}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleInputChange('phone')}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleInputChange('email')}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Enter your message or inquiry"
                    value={formData.message}
                    onChange={handleInputChange('message')}
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-900 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  aria-label={isSubmitting ? "Sending message..." : "Send message"}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </div>
                  ) : (
                    'Send Message'
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Enhanced Campus Maps Section */}
        <motion.div
          className="mt-16 bg-gray-100 rounded-xl p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-blue-900 mb-4">Visit Our Campuses</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              We have three strategically located campuses across Rajasthan. Each campus offers unique programs and facilities. Contact us for campus tours and detailed directions.
            </p>
          </div>

          {/* Campus Selection Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-full p-1 shadow-lg">
              {Object.entries(campusData).map(([key, campus]) => (
                <button
                  key={key}
                  onClick={() => setSelectedCampus(key as CampusKey)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    selectedCampus === key
                      ? 'bg-blue-600 text-white shadow-md transform scale-105'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                  }`}
                  aria-label={`Select ${campus.name}`}
                >
                  {campus.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Campus Details with Interactive Map */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Campus Information */}
              <div className="p-8 lg:p-10">
                <h4 className="text-2xl font-bold text-blue-900 mb-4">
                  {campusData[selectedCampus].name}
                </h4>
                <p className="text-gray-600 mb-6 text-lg">
                  {campusData[selectedCampus].description}
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <MapPinIcon className="w-5 h-5 text-blue-600" />
                    <span className="text-gray-700">{campusData[selectedCampus].location}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <PhoneIcon className="w-5 h-5 text-green-600" />
                    <a 
                      href={`tel:${campusData[selectedCampus].phone}`}
                      className="text-gray-700 hover:text-green-600 transition-colors"
                    >
                      {campusData[selectedCampus].phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <EnvelopeIcon className="w-5 h-5 text-purple-600" />
                    <a 
                      href={`mailto:${campusData[selectedCampus].email}`}
                      className="text-gray-700 hover:text-purple-600 transition-colors"
                    >
                      {campusData[selectedCampus].email}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => window.open(campusData[selectedCampus].mapLink, '_blank')}
                    className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                    aria-label={`Get directions to ${campusData[selectedCampus].name}`}
                  >
                    Get Directions
                  </button>
                </div>
              </div>

              {/* Interactive Map */}
              <div className="p-8 bg-gray-50">
                <InteractiveMap campus={campusData[selectedCampus]} />
              </div>
            </div>
          </div>

          {/* All Campuses Quick Overview */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {Object.entries(campusData).map(([key, campus]) => (
              <motion.div
                key={key}
                className={`bg-white p-6 rounded-lg cursor-pointer transition-all duration-300 ${
                  selectedCampus === key 
                    ? 'ring-2 ring-blue-500 shadow-lg transform scale-105' 
                    : 'hover:shadow-md hover:transform hover:scale-102'
                }`}
                onClick={() => setSelectedCampus(key as CampusKey)}
                whileHover={{ scale: selectedCampus === key ? 1.05 : 1.02 }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setSelectedCampus(key as CampusKey);
                  }
                }}
                aria-label={`Select ${campus.name} campus`}
              >
                <h4 className="font-semibold text-blue-900 mb-2">{campus.name}</h4>
                <p className="text-gray-600 text-sm mb-3">{campus.location}</p>
                <div className="text-xs text-gray-500">
                  Click to view on map
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;