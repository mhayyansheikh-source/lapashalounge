"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Script from 'next/script';

const faqs = [
  {
    question: "Do you offer private events or VIP hookah lounge sections?",
    answer: "Yes, both our Houston and Addison locations feature exclusive VIP areas available for private booking. Perfect for corporate events or private celebrations."
  },
  {
    question: "Is La Pasha Lounge an authentic Persian and Mediterranean restaurant?",
    answer: "Absolutely. Our menu is carefully crafted by expert chefs specializing in authentic Persian grill techniques and Mediterranean classics, making us a top destination in Texas."
  },
  {
    question: "What makes your hookah lounge experience unique compared to competitors?",
    answer: "Unlike many competitors, we use only premium, imported shisha tobaccos, customized fruit heads, and ice hoses, all served within a high-end luxury atmosphere."
  }
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <section className="py-5 bg-dark text-light border-top border-secondary">
      <Script
        id="faq-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold text-gold mb-3" style={{ fontFamily: 'var(--font-playfair)' }}>Frequently Asked Questions</h2>
          <p className="lead text-light-50 max-w-2xl mx-auto">Everything you need to know about your visit.</p>
        </div>
        
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="accordion bg-transparent">
              {faqs.map((faq, index) => (
                <div key={index} className="card bg-transparent border-0 border-bottom border-secondary mb-3 pb-3">
                  <div 
                    className="card-header bg-transparent border-0 p-0 cursor-pointer"
                    onClick={() => toggleFAQ(index)}
                    style={{ cursor: 'pointer' }}
                  >
                    <h5 className="mb-0 d-flex justify-content-between align-items-center text-white">
                      {faq.question}
                      <span className="text-gold fs-3">{activeIndex === index ? '-' : '+'}</span>
                    </h5>
                  </div>
                  <AnimatePresence>
                    {activeIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="card-body p-0 pt-3 text-light-50">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
