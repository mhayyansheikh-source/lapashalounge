"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const tabContent = {
  drinks: {
    title: "Signature Drinks",
    description: "Experience mixology at its finest. Our expert bartenders craft unique, sophisticated cocktails using premium spirits, fresh ingredients, and dramatic presentations like dry ice and gold flakes.",
    images: [
      "/images/drink_1_1783116732865.png",
      "/images/drink_2_1783116742155.png"
    ],
    features: ["Premium Spirits", "Custom Mixology", "Dramatic Presentation", "Non-Alcoholic Options"]
  },
  hookah: {
    title: "Premium Hookah",
    description: "Relax in our VIP lounge with the finest hookah experience. We offer premium glass hookahs, natural coconut coals, fresh fruit bowls, and an exclusive selection of signature flavors.",
    images: [
      "/images/hookah_1_1783116750338.png",
      "/images/hookah_2_1783116758661.png"
    ],
    features: ["Fresh Fruit Bowls", "Natural Coals", "Exclusive Blends", "Ice Hoses Available"]
  }
};

export default function DrinksHookahSection() {
  const [activeTab, setActiveTab] = useState('drinks');

  return (
    <section className="py-5 bg-black text-white" id="lounge">
      <div className="container py-5">
        <div className="text-center mb-5">
          <motion.h2 
            className="display-4 fw-bold text-gold mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontFamily: 'var(--font-lora)' }}
          >
            The Lounge Experience
          </motion.h2>
          <p className="lead text-light-50 max-w-2xl mx-auto mb-5">
            Immerse yourself in luxury. Choose your vibe and discover what makes our nights unforgettable.
          </p>
          
          {/* Animated Tabs */}
          <div className="d-flex justify-content-center gap-3 mb-5 position-relative">
            <button 
              onClick={() => setActiveTab('drinks')}
              className={`btn px-5 py-3 fs-5 fw-bold transition-all ${activeTab === 'drinks' ? 'text-dark bg-gold border-gold' : 'text-white border-secondary hover-border-gold'}`}
              style={{ borderRadius: '2rem', zIndex: 1 }}
            >
              Signature Drinks
            </button>
            <button 
              onClick={() => setActiveTab('hookah')}
              className={`btn px-5 py-3 fs-5 fw-bold transition-all ${activeTab === 'hookah' ? 'text-dark bg-gold border-gold' : 'text-white border-secondary hover-border-gold'}`}
              style={{ borderRadius: '2rem', zIndex: 1 }}
            >
              Premium Hookah
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="position-relative" style={{ minHeight: '500px' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: activeTab === 'drinks' ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: activeTab === 'drinks' ? 30 : -30 }}
              transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
              className="row align-items-center g-5"
            >
              {/* Text Content */}
              <div className="col-lg-5 order-2 order-lg-1">
                <h3 className="display-6 fw-bold mb-4" style={{ fontFamily: 'var(--font-lora)' }}>
                  {tabContent[activeTab].title}
                </h3>
                <p className="fs-5 text-light-50 mb-4 lh-lg">
                  {tabContent[activeTab].description}
                </p>
                <div className="row g-3 mb-4">
                  {tabContent[activeTab].features.map((feature, idx) => (
                    <div className="col-6" key={idx}>
                      <div className="d-flex align-items-center gap-2 text-gold">
                        <i className="bi bi-check-circle-fill"></i>
                        <span className="text-white fw-semibold">{feature}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="btn btn-outline-light rounded-pill px-4 py-2 mt-3 hover-gold">
                  Explore Menu
                </button>
              </div>

              {/* Image Grid */}
              <div className="col-lg-7 order-1 order-lg-2">
                <div className="row g-3">
                  <div className="col-6">
                    <motion.div 
                      className="rounded-4 overflow-hidden shadow-lg border border-secondary"
                      style={{ height: '400px' }}
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      <img 
                        src={tabContent[activeTab].images[0]} 
                        alt={`${tabContent[activeTab].title} Image 1`} 
                        className="w-100 h-100 object-fit-cover hover-scale" 
                      />
                    </motion.div>
                  </div>
                  <div className="col-6">
                    <motion.div 
                      className="rounded-4 overflow-hidden shadow-lg border border-secondary"
                      style={{ height: '400px', marginTop: '40px' }}
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      <img 
                        src={tabContent[activeTab].images[1]} 
                        alt={`${tabContent[activeTab].title} Image 2`} 
                        className="w-100 h-100 object-fit-cover hover-scale" 
                      />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
