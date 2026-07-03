"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const cateringTabs = {
  corporate: {
    title: "Corporate Events",
    description: "Elevate your next corporate gathering, boardroom lunch, or company holiday party. We provide professional, sophisticated catering services featuring premium Mediterranean cuisine that will impress your clients and team.",
    image: "/images/cat_mains_1783114780042.png",
    features: ["Customizable Menus", "Professional Setup", "Buffet or Plated", "Dietary Accommodations"]
  },
  private: {
    title: "Private Parties",
    description: "Celebrate birthdays, anniversaries, and milestones in luxury. Whether hosting at our exclusive lounge or your own venue, we bring the ultimate La Pasha experience to you—complete with premium hookah and mezze platters.",
    image: "/images/gallery_4_1783114762393.png",
    features: ["Exclusive Vibe", "Premium Hookah Catering", "Signature Cocktails", "Dedicated Staff"]
  },
  weddings: {
    title: "Weddings & Galas",
    description: "Make your special day truly unforgettable. Our world-class chefs and event coordinators will design a breathtaking culinary experience, featuring elegant displays, beautiful floral aesthetics, and exquisite Mediterranean flavors.",
    image: "/images/gallery_1_1783114735928.png",
    features: ["Grand Banquet Displays", "Tasting Sessions", "Full Service Staff", "Elegant Presentation"]
  }
};

export default function CateringSection() {
  const [activeTab, setActiveTab] = useState('corporate');

  return (
    <section className="py-5 bg-black text-light" id="catering">
      <div className="container py-5">
        <div className="text-center mb-5">
          <motion.h2 
            className="display-4 fw-bold text-gold mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontFamily: 'var(--font-lora)' }}
          >
            Catering & Events
          </motion.h2>
          <p className="lead text-light-50 max-w-2xl mx-auto mb-5">
            From intimate gatherings to grand celebrations, bring the luxurious taste and atmosphere of La Pasha to your next event.
          </p>
          
          {/* Animated Tabs */}
          <div className="d-flex flex-wrap justify-content-center gap-3 mb-5">
            {Object.keys(cateringTabs).map((tabKey) => (
              <button 
                key={tabKey}
                onClick={() => setActiveTab(tabKey)}
                className={`btn px-4 py-2 fs-5 fw-bold transition-all ${
                  activeTab === tabKey 
                    ? 'text-dark bg-gold border-gold shadow-lg' 
                    : 'text-white border-secondary hover-border-gold'
                }`}
                style={{ borderRadius: '2rem' }}
              >
                {cateringTabs[tabKey].title}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="position-relative" style={{ minHeight: '450px' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="card bg-glass border-secondary overflow-hidden shadow-lg"
              style={{ borderRadius: '2rem' }}
            >
              <div className="row g-0">
                <div className="col-lg-6 order-2 order-lg-1 p-5 d-flex flex-column justify-content-center">
                  <h3 className="display-6 fw-bold mb-4 text-white" style={{ fontFamily: 'var(--font-lora)' }}>
                    {cateringTabs[activeTab].title}
                  </h3>
                  <p className="fs-5 text-light-50 mb-4 lh-lg">
                    {cateringTabs[activeTab].description}
                  </p>
                  
                  <div className="row g-3 mb-5">
                    {cateringTabs[activeTab].features.map((feature, idx) => (
                      <div className="col-sm-6" key={idx}>
                        <div className="d-flex align-items-center gap-2 text-gold">
                          <i className="bi bi-star-fill"></i>
                          <span className="text-white fw-semibold">{feature}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto">
                    <button className="btn btn-primary rounded-pill px-5 py-3 fw-bold text-dark w-100 w-sm-auto shadow-lg hover-scale" style={{ backgroundColor: '#d4af37', borderColor: '#d4af37' }}>
                      Request a Quote
                    </button>
                  </div>
                </div>
                <div className="col-lg-6 order-1 order-lg-2">
                  <div className="h-100" style={{ minHeight: '300px' }}>
                    <img 
                      src={cateringTabs[activeTab].image} 
                      alt={cateringTabs[activeTab].title} 
                      className="w-100 h-100 object-fit-cover" 
                    />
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
