"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const moreTabs = {
  gifts: {
    title: "Gift Cards",
    description: "Give the gift of luxury. A La Pasha gift card is the perfect present for birthdays, anniversaries, or just to show appreciation. Available in digital or physical formats.",
    image: "/images/gallery_2_1783114744206.png",
    buttonText: "Purchase Gift Card",
    icon: "bi-gift"
  },
  careers: {
    title: "Join Our Team",
    description: "Are you passionate about hospitality and luxury service? We are always looking for talented individuals to join the La Pasha family. Explore our open positions today.",
    image: "/images/gallery_1_1783114735928.png",
    buttonText: "View Careers",
    icon: "bi-briefcase"
  },
  merch: {
    title: "Merchandise",
    description: "Take the La Pasha experience home with you. Browse our exclusive collection of premium hookahs, signature shisha blends, and branded apparel.",
    image: "/images/cat_hookah_1783114796794.png",
    buttonText: "Shop Now",
    icon: "bi-bag-heart"
  }
};

export default function MoreSection() {
  const [activeTab, setActiveTab] = useState('gifts');

  return (
    <section className="py-5 bg-black text-light" id="more">
      <div className="container py-5">
        <div className="text-center mb-5">
          <motion.h2 
            className="display-4 fw-bold text-gold mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontFamily: 'var(--font-lora)' }}
          >
            More to Explore
          </motion.h2>
          <p className="lead text-light-50 max-w-2xl mx-auto mb-5">
            Discover additional services and ways to engage with the La Pasha Lounge community.
          </p>
          
          {/* Animated Tabs */}
          <div className="d-flex flex-wrap justify-content-center gap-3 mb-5">
            {Object.keys(moreTabs).map((tabKey) => (
              <button 
                key={tabKey}
                onClick={() => setActiveTab(tabKey)}
                className={`btn px-4 py-2 fs-5 fw-bold transition-all d-flex align-items-center gap-2 ${
                  activeTab === tabKey 
                    ? 'text-dark bg-gold border-gold shadow-lg' 
                    : 'text-white border-secondary hover-border-gold'
                }`}
                style={{ borderRadius: '2rem' }}
              >
                <i className={`bi ${moreTabs[tabKey].icon} fs-5`}></i>
                {moreTabs[tabKey].title}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="position-relative" style={{ minHeight: '400px' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
              transition={{ duration: 0.4 }}
              className="card bg-glass border-secondary overflow-hidden shadow-lg"
              style={{ borderRadius: '2rem' }}
            >
              <div className="row g-0">
                <div className="col-lg-6">
                  <div className="h-100" style={{ minHeight: '350px' }}>
                    <img 
                      src={moreTabs[activeTab].image} 
                      alt={moreTabs[activeTab].title} 
                      className="w-100 h-100 object-fit-cover" 
                    />
                  </div>
                </div>
                <div className="col-lg-6 p-5 d-flex flex-column justify-content-center">
                  <h3 className="display-6 fw-bold mb-4 text-white" style={{ fontFamily: 'var(--font-lora)' }}>
                    {moreTabs[activeTab].title}
                  </h3>
                  <p className="fs-5 text-light-50 mb-5 lh-lg">
                    {moreTabs[activeTab].description}
                  </p>
                  
                  <div>
                    <button className="btn btn-outline-primary rounded-pill px-5 py-3 fw-bold text-gold border-gold hover-gold-fill w-100 w-sm-auto">
                      {moreTabs[activeTab].buttonText} <i className="bi bi-arrow-right ms-2"></i>
                    </button>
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
