"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';

const testimonials = [
  { id: 1, name: "Sarah Jenkins", review: "The best hookah lounge in Houston! The Persian Grill platter was phenomenal, and the ambiance is unmatched.", stars: 5 },
  { id: 2, name: "David M.", review: "I frequent the Addison location for business meetings. The service is always top-tier, and the atmosphere strikes the perfect balance of luxury and comfort.", stars: 5 },
  { id: 3, name: "Amina K.", review: "Unbelievable authentic Mediterranean flavors. The hummus trio and lamb kabob are a must-try. Their signature cocktails perfectly complement the meal.", stars: 5 },
];

export default function TestimonialSection() {
  return (
    <section className="py-5 bg-black text-light">
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold text-gold mb-3" style={{ fontFamily: 'var(--font-playfair)' }}>What Our Guests Say</h2>
          <p className="lead text-light-50 max-w-2xl mx-auto">Experience the luxury through the eyes of our patrons.</p>
        </div>
        
        <div className="row g-4">
          {testimonials.map((testimonial, index) => (
            <div key={testimonial.id} className="col-md-4">
              <motion.div 
                className="card bg-glass border-0 h-100 p-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="card-body d-flex flex-column">
                  <div className="d-flex text-gold mb-3">
                    {[...Array(testimonial.stars)].map((_, i) => <FaStar key={i} className="me-1" />)}
                  </div>
                  <p className="card-text text-light-50 fst-italic mb-4 flex-grow-1">"{testimonial.review}"</p>
                  <h6 className="card-subtitle text-white fw-bold">— {testimonial.name}</h6>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
