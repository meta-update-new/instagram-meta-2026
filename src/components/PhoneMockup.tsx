import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const screenshots = [
  'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=400&h=800&fit=crop',
  'https://images.unsplash.com/photo-1611224885990-ab7363d1f2a9?q=80&w=400&h=800&fit=crop',
  'https://images.unsplash.com/photo-1611162616484-2fd93798939c?q=80&w=400&h=800&fit=crop',
];

export const PhoneMockup = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % screenshots.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative hidden h-[600px] w-[350px] lg:block">
      {/* Phone Image (using a container fallback for the silhouette) */}
      <div className="absolute inset-0 z-10 bg-contain bg-center bg-no-repeat" 
           style={{ backgroundImage: `url('https://www.instagram.com/static/images/homepage/phones/home-phones.png/1dc4a632823c.png')` }}>
      </div>
      
      {/* Screen Content */}
      <div className="absolute top-[26px] right-[18px] bottom-[26px] left-[112px] overflow-hidden rounded-[20px]">
        <AnimatePresence mode="wait">
          <motion.img
            key={index}
            src={screenshots[index]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="h-full w-full object-cover"
            alt="Instagram Screenshot"
          />
        </AnimatePresence>
      </div>
    </div>
  );
};
