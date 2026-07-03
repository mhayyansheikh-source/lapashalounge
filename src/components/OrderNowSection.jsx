"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const orderTabs = {
  delivery: {
    title: "Delivery Partners",
    description: "Enjoy La Pasha from the comfort of your home. We partner with top delivery services to bring our premium Mediterranean cuisine and signature dishes straight to your door.",
    image: "/images/cat_mains_1783114780042.png",
    buttons: [
      { text: "UberEats", icon: "bi-bicycle" },
      { text: "DoorDash", icon: "bi-bag-check" }
    ]
  },
  takeout: {
    title: "Curbside Pickup",
    description: "Skip the line and order ahead. Browse our full digital menu, place your order online, and pick it up fresh from our lounge. Perfect for a quick, luxurious meal on the go.",
    image: "/images/cat_starters_1783114771788.png",
    buttons: [
      { text: "Order Takeout", icon: "bi-shop" }
    ]
  },
  large: {
    title: "Large Group Orders",
    description: "Feeding a crowd? We offer specialized bulk ordering for offices, family gatherings, and parties. Contact us directly for customized platters and priority preparation.",
    image: "/images/gallery_3_1783114752879.png",
    buttons: [
      { text: "View Platter Menu", icon: "bi-card-list" },
      { text: "Call to Order", icon: "bi-telephone" }
    ]
  }
};

export default function OrderNowSection() {
  const [activeTab, setActiveTab] = useState('delivery');

  return (
    <section className="py-5 bg-dark text-light" id="order-now">
      <div className="container py-5">
        <div className="text-center mb-5">
          <motion.h2 
            className="display-4 fw-bold text-gold mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontFamily: 'var(--font-lora)' }}
          >
            Order Now
          </motion.h2>
          <p className="lead text-light-50 max-w-2xl mx-auto mb-5">
            Experience the luxury of La Pasha wherever you are. Choose how you'd like to enjoy your next meal.
          </p>
          
          {/* Animated Tabs */}
          <div className="d-flex flex-wrap justify-content-center gap-3 mb-5 p-2 bg-black rounded-pill d-inline-flex border border-secondary">
            <button 
              onClick={() => setActiveTab('delivery')}
              className={`btn px-4 py-2 fw-bold transition-all rounded-pill ${
                activeTab === 'delivery' 
                  ? 'text-dark bg-gold shadow-lg' 
                  : 'text-white hover-text-gold'
              }`}
            >
              Delivery
            </button>
            <button 
              onClick={() => setActiveTab('takeout')}
              className={`btn px-4 py-2 fw-bold transition-all rounded-pill ${
                activeTab === 'takeout' 
                  ? 'text-dark bg-gold shadow-lg' 
                  : 'text-white hover-text-gold'
              }`}
            >
              Takeout
            </button>
            <button 
              onClick={() => setActiveTab('large')}
              className={`btn px-4 py-2 fw-bold transition-all rounded-pill ${
                activeTab === 'large' 
                  ? 'text-dark bg-gold shadow-lg' 
                  : 'text-white hover-text-gold'
              }`}
            >
              Large Orders
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="position-relative" style={{ minHeight: '400px' }}>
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
                    {orderTabs[activeTab].title}
                  </h3>
                  <p className="fs-5 text-light-50 mb-5 lh-lg">
                    {orderTabs[activeTab].description}
                  </p>
                  
                  <div className="d-flex flex-wrap gap-3 mt-auto">
                    {orderTabs[activeTab].buttons.map((btn, idx) => (
                      <button 
                        key={idx}
                        className={`btn rounded-pill px-4 py-3 fw-bold shadow-lg d-flex align-items-center gap-2 hover-scale ${idx === 0 ? 'btn-primary text-dark border-gold bg-gold' : 'btn-outline-light text-white border-secondary hover-border-gold'}`}
                      >
                        <i className={`bi ${btn.icon} fs-5`}></i> {btn.text}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="col-lg-6 order-1 order-lg-2">
                  <div className="position-relative h-100" style={{ minHeight: '300px' }}>
                    <img 
                      src={orderTabs[activeTab].image} 
                      alt={orderTabs[activeTab].title} 
                      className="w-100 h-100 object-fit-cover" 
                    />
                    {/* Linear Gradient Overlay for smooth edge */}
                    <div className="position-absolute top-0 start-0 w-100 h-100 d-none d-lg-block" style={{ background: 'linear-gradient(to right, rgba(15,15,15,1) 0%, transparent 20%)' }}></div>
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
