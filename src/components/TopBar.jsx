"use client";

import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaClock } from 'react-icons/fa';

export default function TopBar() {
  return (
    <div className="bg-black text-light-50 py-2 border-bottom border-secondary d-none d-lg-block">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center small">
          <div className="d-flex gap-4">
            <span className="d-flex align-items-center gap-2">
              <FaPhoneAlt className="text-gold" /> (713) 492-2300 (Houston) | (972) 385-0555 (Addison)
            </span>
            <span className="d-flex align-items-center gap-2">
              <FaEnvelope className="text-gold" /> info@lapashalounge.com
            </span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <FaClock className="text-gold" /> Open Daily: 11:00 AM - 2:00 AM
          </div>
        </div>
      </div>
    </div>
  );
}
