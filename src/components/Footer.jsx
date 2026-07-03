"use client";

import React from 'react';
import { FaInstagram, FaFacebookF, FaYelp } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-black text-light py-5 border-top border-secondary">
      <div className="container py-4">
        <div className="row g-5">
          <div className="col-lg-4">
            <h3 className="text-gold mb-4 fw-bold" style={{ fontFamily: 'var(--font-playfair)' }}>La Pasha Lounge</h3>
            <p className="text-light-50 mb-4">
              The premier destination for Mediterranean cuisine, Persian grill, and premium hookah in Texas. Experience luxury, taste tradition.
            </p>
            <div className="d-flex gap-3">
              <a href="#instagram" className="btn btn-outline-light rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}><FaInstagram /></a>
              <a href="#facebook" className="btn btn-outline-light rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}><FaFacebookF /></a>
              <a href="#yelp" className="btn btn-outline-light rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}><FaYelp /></a>
            </div>
          </div>
          
          <div className="col-lg-4">
            <h5 className="mb-4 text-white">Locations</h5>
            <div className="mb-4">
              <h6 className="text-gold">Houston</h6>
              <p className="text-light-50 small mb-1">2475 S Kirkwood Rd, Houston, TX 77077</p>
              <a href="tel:+10000000000" className="text-light text-decoration-none small">Call Us</a>
            </div>
            <div>
              <h6 className="text-gold">Addison</h6>
              <p className="text-light-50 small mb-1">3855 Belt Line Rd, Addison, TX 75001</p>
              <a href="tel:+10000000000" className="text-light text-decoration-none small">Call Us</a>
            </div>
          </div>
          
          <div className="col-lg-4">
            <h5 className="mb-4 text-white">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="#menu" className="text-light-50 text-decoration-none hover-gold">Menu</a></li>
              <li className="mb-2"><a href="#reservations" className="text-light-50 text-decoration-none hover-gold">Reservations</a></li>
              <li className="mb-2"><a href="#catering" className="text-light-50 text-decoration-none hover-gold">Catering</a></li>
              <li className="mb-2"><a href="#lounge" className="text-light-50 text-decoration-none hover-gold">Hookah Lounge</a></li>
              <li className="mb-2"><a href="#privacy" className="text-light-50 text-decoration-none hover-gold">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="text-center mt-5 pt-4 border-top border-secondary text-light-50 small">
          <p className="mb-0">&copy; {new Date().getFullYear()} La Pasha Lounge & Grill. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
