"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from './CartProvider';
import { FaTimes, FaTrash } from 'react-icons/fa';

export default function CartDrawer() {
  const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="position-fixed top-0 start-0 w-100 h-100 bg-black"
            style={{ opacity: 0.5, zIndex: 1040 }}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="position-fixed top-0 end-0 h-100 bg-dark shadow-lg d-flex flex-column border-start border-secondary"
            style={{ width: '100%', maxWidth: '400px', zIndex: 1050 }}
          >
            <div className="p-4 border-bottom border-secondary d-flex justify-content-between align-items-center bg-black">
              <h4 className="mb-0 text-gold" style={{ fontFamily: 'var(--font-playfair)' }}>Your Order</h4>
              <button onClick={() => setIsCartOpen(false)} className="btn btn-link text-light p-0 fs-4"><FaTimes /></button>
            </div>
            
            <div className="flex-grow-1 overflow-auto p-4">
              {cartItems.length === 0 ? (
                <div className="text-center text-light-50 mt-5">
                  <p>Your cart is empty.</p>
                  <button onClick={() => setIsCartOpen(false)} className="btn btn-outline-primary border-gold text-gold mt-3">Browse Menu</button>
                </div>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {cartItems.map(item => (
                    <div key={item.id} className="d-flex gap-3 align-items-center bg-glass p-3 rounded border border-secondary">
                      <img src={item.img} alt={item.name} className="rounded" style={{ width: '60px', height: '60px', objectFit: 'cover' }} />
                      <div className="flex-grow-1">
                        <h6 className="mb-1 text-white">{item.name}</h6>
                        <div className="text-gold fw-bold small">{item.price}</div>
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        <button className="btn btn-sm btn-outline-light py-0 px-2" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                        <span className="text-white">{item.quantity}</span>
                        <button className="btn btn-sm btn-outline-light py-0 px-2" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                      </div>
                      <button className="btn btn-link text-danger p-0 ms-2" onClick={() => removeFromCart(item.id)}><FaTrash /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {cartItems.length > 0 && (
              <div className="p-4 bg-black border-top border-secondary">
                <div className="d-flex justify-content-between mb-3 text-white">
                  <span className="fw-bold">Subtotal</span>
                  <span className="fw-bold text-gold">${cartTotal.toFixed(2)}</span>
                </div>
                <button className="btn btn-primary w-100 py-3 text-dark fw-bold hover-gold-fill" onClick={() => alert("Mock Checkout Triggered!")}>Proceed to Checkout</button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
