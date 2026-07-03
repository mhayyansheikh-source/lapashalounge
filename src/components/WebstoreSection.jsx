"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from './CartProvider';

const menuItems = [
  { id: 1, name: "Lamb Kabob", category: "Mains", desc: "Charbroiled lamb tenderloin, saffron basmati rice", price: "$24", img: "/images/cat_mains_1783114780042.png" },
  { id: 2, name: "Hummus Trio", category: "Starters", desc: "Classic, roasted red pepper, and spicy garlic with pita", price: "$12", img: "/images/cat_starters_1783114771788.png" },
  { id: 3, name: "Premium Hookah", category: "Hookah", desc: "Signature blend flavors with ice hose included", price: "$35", img: "/images/cat_hookah_1783114796794.png" },
  { id: 4, name: "Signature Cocktail", category: "Drinks", desc: "Crafted mixology with premium spirits and fresh garnishes", price: "$16", img: "/images/cat_drinks_1783114789024.png" },
  { id: 5, name: "Persian Platter", category: "Mains", desc: "Assortment of premium grilled meats and saffron rice", price: "$45", img: "/images/gallery_3_1783114752879.png" },
  { id: 6, name: "Mediterranean Mezze", category: "Starters", desc: "Assorted olives, feta, fresh vegetables and dips", price: "$18", img: "/images/hero_cuisine_1783114133886.png" },
];

const tabs = ['All', 'Starters', 'Mains', 'Hookah', 'Drinks'];

export default function WebstoreSection() {
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState('All');

  const filteredItems = activeTab === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeTab);

  return (
    <section id="menu" className="py-5 bg-dark text-light">
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold text-gold mb-3" style={{ fontFamily: 'var(--font-lora)' }}>Featured Offerings</h2>
          <p className="lead text-light-50 max-w-2xl mx-auto mb-5">Discover our most popular dishes and premium lounge experiences, available for dine-in or convenient online ordering.</p>
          
          {/* Tabs Navigation */}
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`btn rounded-pill px-4 py-2 fw-semibold transition-all ${
                  activeTab === tab 
                    ? 'btn-primary text-dark border-gold' 
                    : 'btn-outline-light border-secondary text-light-50 hover-text-white hover-border-gold'
                }`}
                style={{ 
                  backgroundColor: activeTab === tab ? '#d4af37' : 'transparent',
                  borderColor: activeTab === tab ? '#d4af37' : 'rgba(255,255,255,0.2)'
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        
        <motion.div layout className="row g-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div 
                key={item.id} 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="col-12 col-md-6 col-lg-4"
              >
                <div className="card bg-glass border-secondary h-100 overflow-hidden" style={{ borderRadius: '1rem' }}>
                  <div style={{ height: '220px', overflow: 'hidden' }}>
                    <img 
                      src={item.img} 
                      className="card-img-top w-100 h-100" 
                      style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                      alt={item.name} 
                      onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                      onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    />
                  </div>
                  <div className="card-body p-4 d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h5 className="card-title fw-bold mb-0 text-white" style={{ fontFamily: 'var(--font-lora)' }}>{item.name}</h5>
                      <span className="text-gold fw-bold fs-5">{item.price}</span>
                    </div>
                    <span className="badge bg-dark border border-secondary text-light-50 mb-3 align-self-start">{item.category}</span>
                    <p className="card-text text-light-50 small mb-4">{item.desc}</p>
                    <button onClick={() => addToCart(item)} className="btn btn-outline-primary mt-auto w-100 border-gold text-gold hover-gold-fill fw-bold rounded-pill">Add to Order</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        <div className="text-center mt-5 pt-4">
          <button className="btn btn-primary px-5 py-3 text-dark fw-bold rounded-pill hover-scale transition-all" style={{ backgroundColor: '#d4af37', borderColor: '#d4af37' }}>
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
}
