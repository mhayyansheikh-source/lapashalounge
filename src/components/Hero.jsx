"use client";

import React from 'react';
import { motion } from 'framer-motion';
import ReservationForm from './ReservationForm';

export default function Hero() {
  return (
    <section className="hero-section text-light">
      {/* Background Image/Overlay */}
      <div 
        className="position-absolute top-0 start-0 w-100 h-100" 
        style={{
          background: 'linear-gradient(135deg, rgba(15,15,15,0.95) 0%, rgba(15,15,15,0.7) 100%), url(/images/hero_interior_1783114141953.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: -1
        }}
      ></div>

      <div className="container hero-padding">
        <div className="row">
          {/* Left Column: Typography */}
          <div className="col-lg-6 mb-5 mb-lg-0 pe-lg-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="display-3 fw-bold mb-4" style={{ fontFamily: 'var(--font-playfair)' }}>
                Experience True <span className="text-gold">Mediterranean</span> Luxury
              </h1>
              <p className="lead fs-4 text-light-50 mb-5">
                Join us at La Pasha Lounge for authentic cuisine, premium hookah, and an unforgettable ambiance in Texas.
              </p>
              <div className="d-flex gap-3 mb-5">
                <a href="#menu" className="btn btn-outline-light rounded-pill px-4 py-2">Explore Menu</a>
                <a href="#lounge" className="btn btn-link text-gold text-decoration-none">Discover Hookah &rarr;</a>
              </div>
              
              <div className="row g-3">
                <div className="col-6">
                  <div className="rounded-4 overflow-hidden shadow-lg border border-secondary" style={{ height: '140px' }}>
                    <img src="/images/hero_cuisine_1783114133886.png" alt="Mediterranean Cuisine" className="w-100 h-100 object-fit-cover hover-scale" style={{ transition: 'transform 0.3s ease' }} />
                  </div>
                </div>
                <div className="col-6">
                  <div className="rounded-4 overflow-hidden shadow-lg border border-secondary" style={{ height: '140px' }}>
                    <img src="/images/hero_interior_1783114141953.png" alt="Restaurant Interior" className="w-100 h-100 object-fit-cover hover-scale" style={{ transition: 'transform 0.3s ease' }} />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: 6-Step Form */}
          <div className="col-lg-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="rounded-4 overflow-hidden shadow-lg border border-secondary mb-4 d-none d-lg-block" style={{ height: '180px' }}>
                <img src="/images/hero_hookah_1783114150909.png" alt="Premium Hookah" className="w-100 h-100 object-fit-cover hover-scale" style={{ transition: 'transform 0.3s ease' }} />
              </div>
              <ReservationForm />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
