"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const categories = [
  {
    id: 'starters',
    title: 'Starters & Meze',
    image: '/images/cat_starters_1783114771788.png',
    link: '#menu'
  },
  {
    id: 'mains',
    title: 'Persian Grill',
    image: '/images/cat_mains_1783114780042.png',
    link: '#menu'
  },
  {
    id: 'drinks',
    title: 'Signature Cocktails',
    image: '/images/cat_drinks_1783114789024.png',
    link: '#menu'
  },
  {
    id: 'hookah',
    title: 'Premium Hookah',
    image: '/images/cat_hookah_1783114796794.png',
    link: '#lounge'
  }
];

export default function MenuCategories() {
  return (
    <section className="py-5 bg-black" id="categories">
      <div className="container">
        <div className="text-center mb-5">
          <motion.h2 
            className="display-5 fw-bold text-white mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ fontFamily: 'var(--font-lora)' }}
          >
            Explore Our <span className="text-gold">Offerings</span>
          </motion.h2>
          <motion.div 
            className="mx-auto bg-gold" 
            style={{ width: '60px', height: '3px' }}
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
        </div>

        <div className="row g-4">
          {categories.map((cat, index) => (
            <div key={cat.id} className="col-12 col-sm-6 col-lg-3">
              <Link href={cat.link} className="text-decoration-none">
                <motion.div 
                  className="card bg-dark border-secondary h-100 overflow-hidden text-center category-card hover-scale"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  style={{ borderRadius: '1rem', transition: 'transform 0.3s ease, border-color 0.3s ease' }}
                  whileHover={{ scale: 1.05, borderColor: '#d4af37' }}
                >
                  <div style={{ height: '200px', overflow: 'hidden' }}>
                    <img 
                      src={cat.image} 
                      alt={cat.title} 
                      className="w-100 h-100 object-fit-cover"
                      style={{ transition: 'transform 0.5s ease' }}
                    />
                  </div>
                  <div className="card-body p-4 bg-glass">
                    <h4 className="card-title text-white mb-0" style={{ fontFamily: 'var(--font-lora)' }}>{cat.title}</h4>
                  </div>
                </motion.div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
