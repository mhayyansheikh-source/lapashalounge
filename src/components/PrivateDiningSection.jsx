"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const diningTabs = {
  event: {
    title: "Book an Event",
    description: "Experience the ultimate private dining at La Pasha. From exclusive corporate dinners to intimate family gatherings, our luxurious dining room provides the perfect backdrop. Enjoy tailored menus, dedicated service, and an unforgettable atmosphere.",
    image: "/images/hero_interior_1783114141953.png",
    features: ["Tailored Dining Menus", "Dedicated Waitstaff", "Flexible Seating", "Luxurious Ambiance"]
  },
  vip: {
    title: "VIP Sections",
    description: "Elevate your night out with our exclusive VIP Sections. Enjoy premium bottle service, top-tier hookah flavors, and the best seats in the house. Perfect for celebrating milestones or simply enjoying a night of luxury.",
    image: "/images/hookah_2_1783116758661.png",
    features: ["Premium Bottle Service", "Exclusive Seating", "Priority Hookah Service", "Dedicated Host"]
  }
};

export default function PrivateDiningSection() {
  const [activeTab, setActiveTab] = useState('event');

  return (
    <section className="py-5 bg-dark text-light" id="private-dining">
      <div className="container py-5">
        <div className="text-center mb-5">
          <motion.h2 
            className="display-4 fw-bold text-gold mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontFamily: 'var(--font-lora)' }}
          >
            Private Dining & VIP
          </motion.h2>
          <p className="lead text-light-50 max-w-2xl mx-auto mb-5">
            Reserve your exclusive experience at La Pasha. Whether it's a private dinner or a VIP night out, we ensure every detail is perfect.
          </p>
          
          {/* Animated Tabs */}
          <div className="d-flex justify-content-center gap-3 mb-5">
            <button 
              onClick={() => setActiveTab('event')}
              className={`btn px-5 py-3 fs-5 fw-bold transition-all ${
                activeTab === 'event' 
                  ? 'text-dark bg-gold border-gold shadow-lg' 
                  : 'text-white border-secondary hover-border-gold'
              }`}
              style={{ borderRadius: '2rem' }}
            >
              Book an Event
            </button>
            <button 
              onClick={() => setActiveTab('vip')}
              className={`btn px-5 py-3 fs-5 fw-bold transition-all ${
                activeTab === 'vip' 
                  ? 'text-dark bg-gold border-gold shadow-lg' 
                  : 'text-white border-secondary hover-border-gold'
              }`}
              style={{ borderRadius: '2rem' }}
            >
              VIP Sections
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="position-relative" style={{ minHeight: '450px' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: activeTab === 'event' ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: activeTab === 'event' ? 30 : -30 }}
              transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
              className="row align-items-center g-5"
            >
              {/* Text Content */}
              <div className="col-lg-5 order-2 order-lg-1">
                <h3 className="display-5 fw-bold mb-4 text-white" style={{ fontFamily: 'var(--font-lora)' }}>
                  {diningTabs[activeTab].title}
                </h3>
                <p className="fs-5 text-light-50 mb-5 lh-lg">
                  {diningTabs[activeTab].description}
                </p>
                
                <div className="row g-4 mb-5">
                  {diningTabs[activeTab].features.map((feature, idx) => (
                    <div className="col-sm-6" key={idx}>
                      <div className="d-flex align-items-center gap-3">
                        <div className="rounded-circle bg-gold bg-opacity-25 p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                          <i className="bi bi-gem text-gold fs-5"></i>
                        </div>
                        <span className="text-white fw-semibold">{feature}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="d-flex gap-3">
                  <button className="btn btn-primary rounded-pill px-4 py-3 fw-bold text-dark hover-scale shadow-lg" style={{ backgroundColor: '#d4af37', borderColor: '#d4af37' }}>
                    Reserve Now
                  </button>
                  <button className="btn btn-outline-light rounded-pill px-4 py-3 fw-bold border-secondary hover-border-gold hover-text-gold">
                    View Packages
                  </button>
                </div>
              </div>

              {/* Image Content */}
              <div className="col-lg-7 order-1 order-lg-2">
                <div className="position-relative">
                  <div 
                    className="position-absolute w-100 h-100 bg-gold rounded-4" 
                    style={{ top: '20px', left: '20px', opacity: '0.1' }}
                  ></div>
                  <motion.div 
                    className="rounded-4 overflow-hidden shadow-lg position-relative border border-secondary"
                    style={{ height: '500px', zIndex: 2 }}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img 
                      src={diningTabs[activeTab].image} 
                      alt={diningTabs[activeTab].title} 
                      className="w-100 h-100 object-fit-cover hover-scale" 
                    />
                    
                    {/* Decorative overlay */}
                    <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(to top, rgba(15,15,15,0.8) 0%, transparent 50%)' }}></div>
                    <div className="position-absolute bottom-0 start-0 p-4 w-100">
                      <h4 className="text-gold fw-bold mb-0" style={{ fontFamily: 'var(--font-lora)' }}>Experience La Pasha</h4>
                      <p className="text-white-50 mb-0">Unparalleled luxury and service.</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
