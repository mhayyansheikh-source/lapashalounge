"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaMapMarkerAlt, FaUtensils, FaCocktail, FaGlassCheers } from 'react-icons/fa';

export default function MegaMenu() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleMouseEnter = (menu) => setOpenDropdown(menu);
  const handleMouseLeave = () => setOpenDropdown(null);

  const toggleDropdown = (menu) => {
    if (openDropdown === menu) setOpenDropdown(null);
    else setOpenDropdown(menu);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-transparent py-3" style={{ zIndex: 1000, fontFamily: 'var(--font-lora)' }}>
      <div className="container">
        {/* Logo Section */}
        <a className="navbar-brand text-white text-center d-flex flex-column align-items-center" href="/">
          <span className="fs-1" style={{ fontFamily: 'var(--font-dancing)', lineHeight: '1' }}>La Pasha</span>
          <span className="text-uppercase tracking-widest text-white-50" style={{ fontSize: '0.6rem', letterSpacing: '2px', fontFamily: 'var(--font-inter)' }}>
            Lounge and Grill
          </span>
        </a>
        
        <button 
          className="navbar-toggler border-0" 
          type="button" 
          onClick={() => setIsMobileOpen(!isMobileOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className={`collapse navbar-collapse justify-content-end align-items-lg-center ${isMobileOpen ? 'show bg-dark p-4 rounded mt-3 shadow-lg border border-secondary' : ''}`}>
          <ul className="navbar-nav align-items-start align-items-lg-center w-100 justify-content-end">
            
            <li className="nav-item me-lg-4 mb-3 mb-lg-0 w-100">
              <a href="#order" className="btn btn-primary rounded-0 px-4 py-2 fw-bold text-dark w-100" style={{ letterSpacing: '1px' }}>
                ORDER NOW
              </a>
            </li>

            <li 
              className="nav-item dropdown me-lg-4 mb-2 mb-lg-0 w-100"
              onMouseEnter={() => handleMouseEnter('locations')}
              onMouseLeave={handleMouseLeave}
              onClick={() => toggleDropdown('locations')}
            >
              <a className="nav-link fw-semibold text-uppercase text-white d-flex justify-content-between align-items-center w-100" href="#locations" role="button">
                LOCATIONS <span className="ms-1" style={{ fontSize: '0.7em' }}>▼</span>
              </a>
              <AnimatePresence>
                {openDropdown === 'locations' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.2 }}
                    className="dropdown-menu-responsive d-block bg-dark p-4 shadow border-top border-primary"
                    style={{ minWidth: '250px' }}
                  >
                    <ul className="list-unstyled mb-0">
                      <li><a href="#houston" className="text-decoration-none text-light-50 d-block py-2 hover-gold"><FaMapMarkerAlt className="me-2 text-gold"/> Houston, TX</a></li>
                      <li><a href="#addison" className="text-decoration-none text-light-50 d-block py-2 hover-gold"><FaMapMarkerAlt className="me-2 text-gold"/> Addison, TX</a></li>
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            <li 
              className="nav-item dropdown me-lg-4 mb-2 mb-lg-0 w-100"
              onMouseEnter={() => handleMouseEnter('menus')}
              onMouseLeave={handleMouseLeave}
              onClick={() => toggleDropdown('menus')}
            >
              <a className="nav-link fw-semibold text-uppercase text-white d-flex justify-content-between align-items-center w-100" href="#menu" role="button">
                MENUS <span className="ms-1" style={{ fontSize: '0.7em' }}>▼</span>
              </a>
              <AnimatePresence>
                {openDropdown === 'menus' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.2 }}
                    className="dropdown-menu-responsive d-block bg-dark p-4 shadow border-top border-primary"
                    style={{ minWidth: '250px' }}
                  >
                    <ul className="list-unstyled mb-0">
                      <li><a href="#menu" className="text-decoration-none text-light-50 d-block py-2 hover-gold"><FaUtensils className="me-2 text-gold"/> Main Menu</a></li>
                      <li><a href="#drinks" className="text-decoration-none text-light-50 d-block py-2 hover-gold"><FaCocktail className="me-2 text-gold"/> Drinks & Hookah</a></li>
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            <li className="nav-item me-lg-4 mb-2 mb-lg-0 w-100">
              <a className="nav-link fw-semibold text-uppercase text-white w-100" href="#catering">CATERING</a>
            </li>

            <li 
              className="nav-item dropdown me-lg-4 mb-2 mb-lg-0 w-100"
              onMouseEnter={() => handleMouseEnter('private')}
              onMouseLeave={handleMouseLeave}
              onClick={() => toggleDropdown('private')}
            >
              <a className="nav-link fw-semibold text-uppercase text-white d-flex justify-content-between align-items-center w-100" href="#private-dining" role="button">
                PRIVATE DINING <span className="ms-1" style={{ fontSize: '0.7em' }}>▼</span>
              </a>
              <AnimatePresence>
                {openDropdown === 'private' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.2 }}
                    className="dropdown-menu-responsive d-block bg-dark p-4 shadow border-top border-primary"
                  >
                     <ul className="list-unstyled mb-0">
                      <li><a href="#book" className="text-decoration-none text-light-50 d-block py-2 hover-gold"><FaGlassCheers className="me-2 text-gold"/> Book an Event</a></li>
                      <li><a href="#vip" className="text-decoration-none text-light-50 d-block py-2 hover-gold">VIP Sections</a></li>
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            <li className="nav-item w-100 mb-2 mb-lg-0">
              <a className="nav-link fw-semibold text-uppercase text-white w-100" href="#more">MORE</a>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}
