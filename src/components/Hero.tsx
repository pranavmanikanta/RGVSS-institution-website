import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

import video1 from './video1.mp4';
import video2 from './video2.mp4';
import video3 from './video3.mp4';

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      video: video1,
      title: 'Celebrating 25 Years of Educational Excellence',
      subtitle: 'Nurturing minds, shaping futures since 2000',
    },
    {
      video: video2,
      title: 'Three Distinguished Campuses',
      subtitle: 'Amarwasi • Todaraisingh • Kookar',
    },
    {
      video: video3,
      title: 'Empowering Future Innovators',
      subtitle: 'Where dreams meet opportunity',
    },
  ];

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  // ✅ Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval); // Cleanup on unmount
  }, [slides.length]);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <AnimatePresence>
        <motion.video
          key={currentSlide}
          src={slides[currentSlide].video}
          autoPlay
          loop
          muted
          playsInline
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full h-full object-cover absolute"
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-white text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold">{slides[currentSlide].title}</h1>
        <p className="mt-4 text-lg md:text-2xl">{slides[currentSlide].subtitle}</p>
      </div>

      <div className="absolute top-1/2 transform -translate-y-1/2 left-4 text-white cursor-pointer" onClick={handlePrev}>
        <ChevronLeftIcon className="w-10 h-10" />
      </div>
      <div className="absolute top-1/2 transform -translate-y-1/2 right-4 text-white cursor-pointer" onClick={handleNext}>
        <ChevronRightIcon className="w-10 h-10" />
      </div>
    </div>
  );
};

export default Hero;