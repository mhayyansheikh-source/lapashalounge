"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const locations = {
  houston: {
    city: "Houston, TX",
    address: "1234 Westheimer Rd, Houston, TX 77098",
    phone: "(713) 555-0192",
    hours: "Sun-Wed: 11AM - 12AM | Thu-Sat: 11AM - 2AM",
    image: "/images/loc_houston_1783117048668.png",
    description: "Located in the heart of Houston, our flagship lounge offers an expansive luxury patio, vibrant city views, and an unforgettable dining experience."
  },
  addison: {
    city: "Addison, TX",
    address: "5678 Belt Line Rd, Dallas, TX 75254",
    phone: "(972) 555-0143",
    hours: "Sun-Wed: 12PM - 1AM | Thu-Sat: 12PM - 3AM",
    image: "/images/loc_addison_1783117058059.png",
    description: "Our Addison location redefines luxury nightlife. Featuring a grand entrance, exclusive VIP sections, and sophisticated warm lighting perfect for any occasion."
  }
};

export default function LocationsSection() {
  const [activeLoc, setActiveLoc] = useState('houston');

  return (
    <section className="py-5 bg-dark text-light" id="locations">
      <div className="container py-5">
        <div className="text-center mb-5">
          <motion.h2 
            className="display-4 fw-bold text-gold mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontFamily: 'var(--font-lora)' }}
          >
            Our Locations
          </motion.h2>
          <p className="lead text-light-50 max-w-2xl mx-auto mb-5">
            Visit us across Texas for an unparalleled Mediterranean dining and premium lounge experience.
          </p>
          
          {/* Animated Tabs */}
          <div className="d-flex justify-content-center gap-3 mb-5">
            <button 
              onClick={() => setActiveLoc('houston')}
              className={`btn px-5 py-3 fs-5 fw-bold transition-all ${activeLoc === 'houston' ? 'text-dark bg-gold border-gold shadow-lg' : 'text-white border-secondary hover-border-gold'}`}
              style={{ borderRadius: '2rem' }}
            >
              Houston, TX
            </button>
            <button 
              onClick={() => setActiveLoc('addison')}
              className={`btn px-5 py-3 fs-5 fw-bold transition-all ${activeLoc === 'addison' ? 'text-dark bg-gold border-gold shadow-lg' : 'text-white border-secondary hover-border-gold'}`}
              style={{ borderRadius: '2rem' }}
            >
              Addison, TX
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="position-relative" style={{ minHeight: '400px' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLoc}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="card bg-glass border-secondary overflow-hidden shadow-lg"
              style={{ borderRadius: '2rem' }}
            >
              <div className="row g-0">
                <div className="col-lg-6">
                  <div className="h-100" style={{ minHeight: '400px' }}>
                    <img 
                      src={locations[activeLoc].image} 
                      alt={locations[activeLoc].city} 
                      className="w-100 h-100 object-fit-cover" 
                    />
                  </div>
                </div>
                <div className="col-lg-6 d-flex align-items-center p-5">
                  <div>
                    <h3 className="display-6 fw-bold mb-4 text-white" style={{ fontFamily: 'var(--font-lora)' }}>
                      La Pasha {locations[activeLoc].city}
                    </h3>
                    <p className="fs-5 text-light-50 mb-4 lh-lg">
                      {locations[activeLoc].description}
                    </p>
                    
                    <ul className="list-unstyled mb-4">
                      <li className="d-flex align-items-center gap-3 mb-3 fs-5">
                        <i className="bi bi-geo-alt-fill text-gold fs-4"></i>
                        <span className="text-white">{locations[activeLoc].address}</span>
                      </li>
                      <li className="d-flex align-items-center gap-3 mb-3 fs-5">
                        <i className="bi bi-telephone-fill text-gold fs-4"></i>
                        <span className="text-white">{locations[activeLoc].phone}</span>
                      </li>
                      <li className="d-flex align-items-center gap-3 fs-5">
                        <i className="bi bi-clock-fill text-gold fs-4"></i>
                        <span className="text-white">{locations[activeLoc].hours}</span>
                      </li>
                    </ul>

                    <div className="d-flex gap-3 mt-4">
                      <button className="btn btn-outline-light rounded-pill px-4 py-2 hover-gold border-secondary">
                        Get Directions
                      </button>
                      <button className="btn btn-outline-primary rounded-pill px-4 py-2 border-gold text-gold hover-gold-fill">
                        Book a Table
                      </button>
                    </div>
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
