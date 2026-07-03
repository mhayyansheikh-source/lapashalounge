"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const stepVariants = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -50 }
};

export default function ReservationForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    location: '',
    service: '',
    date: '',
    guests: '',
    name: '',
    email: '',
    requests: ''
  });

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <motion.div key="step1" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="text-center">
            <h3 className="mb-4 text-gold" style={{ fontFamily: 'var(--font-playfair)' }}>Select Location</h3>
            <div className="d-grid gap-3">
              <button className="btn btn-outline-light py-3 fs-5" onClick={() => { handleChange({ target: { name: 'location', value: 'Houston' } }); nextStep(); }}>Houston, TX</button>
              <button className="btn btn-outline-light py-3 fs-5" onClick={() => { handleChange({ target: { name: 'location', value: 'Addison' } }); nextStep(); }}>Addison, TX</button>
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div key="step2" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="text-center">
            <h3 className="mb-4 text-gold" style={{ fontFamily: 'var(--font-playfair)' }}>What are you joining us for?</h3>
            <div className="d-grid gap-3">
              {['Dine-in', 'Hookah Lounge', 'Takeout', 'Catering Inquiry'].map(srv => (
                <button key={srv} className="btn btn-outline-light py-2" onClick={() => { handleChange({ target: { name: 'service', value: srv } }); nextStep(); }}>{srv}</button>
              ))}
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div key="step3" variants={stepVariants} initial="initial" animate="animate" exit="exit">
            <h3 className="mb-4 text-gold text-center" style={{ fontFamily: 'var(--font-playfair)' }}>When?</h3>
            <input type="datetime-local" name="date" className="form-control custom-input mb-4 py-3" onChange={handleChange} value={formData.date} />
            <button className="btn btn-primary w-100 py-3 text-dark fw-bold" onClick={nextStep} disabled={!formData.date}>Continue</button>
          </motion.div>
        );
      case 4:
        return (
          <motion.div key="step4" variants={stepVariants} initial="initial" animate="animate" exit="exit">
            <h3 className="mb-4 text-gold text-center" style={{ fontFamily: 'var(--font-playfair)' }}>Party Size</h3>
            <input type="number" min="1" max="20" name="guests" placeholder="Number of guests" className="form-control custom-input mb-4 py-3" onChange={handleChange} value={formData.guests} />
            <button className="btn btn-primary w-100 py-3 text-dark fw-bold" onClick={nextStep} disabled={!formData.guests}>Continue</button>
          </motion.div>
        );
      case 5:
        return (
          <motion.div key="step5" variants={stepVariants} initial="initial" animate="animate" exit="exit">
            <h3 className="mb-4 text-gold text-center" style={{ fontFamily: 'var(--font-playfair)' }}>Your Details</h3>
            <input type="text" name="name" placeholder="Full Name" className="form-control custom-input mb-3 py-3" onChange={handleChange} value={formData.name} />
            <input type="email" name="email" placeholder="Email Address" className="form-control custom-input mb-4 py-3" onChange={handleChange} value={formData.email} />
            <button className="btn btn-primary w-100 py-3 text-dark fw-bold" onClick={nextStep} disabled={!formData.name || !formData.email}>Continue</button>
          </motion.div>
        );
      case 6:
        return (
          <motion.div key="step6" variants={stepVariants} initial="initial" animate="animate" exit="exit">
            <h3 className="mb-4 text-gold text-center" style={{ fontFamily: 'var(--font-playfair)' }}>Final Touches</h3>
            <textarea name="requests" placeholder="Any special requests? (Optional)" className="form-control custom-input mb-4 py-3" rows="3" onChange={handleChange} value={formData.requests}></textarea>
            <button className="btn btn-primary w-100 py-3 text-dark fw-bold" onClick={nextStep}>Confirm Reservation</button>
          </motion.div>
        );
      case 7:
        return (
          <motion.div key="step7" variants={stepVariants} initial="initial" animate="animate" exit="exit" className="text-center py-5">
            <h2 className="text-gold mb-3" style={{ fontFamily: 'var(--font-playfair)' }}>Thank You, {formData.name.split(' ')[0]}!</h2>
            <p className="lead text-light mb-4">Your reservation for {formData.guests} at our {formData.location} location is confirmed for {new Date(formData.date).toLocaleString()}.</p>
            <p className="text-light-50">We look forward to serving you.</p>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-glass form-step position-relative overflow-hidden">
      {step > 1 && step < 7 && (
        <button onClick={prevStep} className="btn btn-link text-light text-decoration-none position-absolute top-0 start-0 m-3 p-0">&larr; Back</button>
      )}
      <div className="pt-4">
        {step < 7 && (
          <div className="progress mb-4" style={{ height: '3px', background: 'rgba(255,255,255,0.1)' }}>
            <div className="progress-bar bg-primary" role="progressbar" style={{ width: `${(step / 6) * 100}%` }}></div>
          </div>
        )}
        <AnimatePresence mode="wait">
          {renderStep()}
        </AnimatePresence>
      </div>
    </div>
  );
}
