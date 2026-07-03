"use client";

import React from 'react';
import { motion } from 'framer-motion';

const images = [
  "/images/gallery_1_1783114735928.png",
  "/images/gallery_2_1783114744206.png",
  "/images/gallery_3_1783114752879.png",
  "/images/gallery_4_1783114762393.png"
];

export default function GallerySection() {
  return (
    <section className="py-5 bg-dark">
      <div className="container-fluid px-0">
        <div className="row g-0">
          {images.map((src, index) => (
            <div key={index} className="col-6 col-md-3">
              <motion.div 
                className="overflow-hidden"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                style={{ height: '300px' }}
              >
                <motion.img 
                  src={src} 
                  alt={`La Pasha Lounge Atmosphere ${index + 1}`} 
                  className="w-100 h-100" 
                  style={{ objectFit: 'cover' }}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
