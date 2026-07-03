"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Mock initial data for tables
const initialTables = [
  { id: 'T1', status: 'available', capacity: 2, zone: 'Main Dining' },
  { id: 'T2', status: 'occupied', capacity: 4, zone: 'Main Dining' },
  { id: 'T3', status: 'reserved', capacity: 6, zone: 'Main Dining' },
  { id: 'T4', status: 'dirty', capacity: 2, zone: 'Main Dining' },
  { id: 'H1', status: 'available', capacity: 4, zone: 'Hookah Lounge' },
  { id: 'H2', status: 'occupied', capacity: 4, zone: 'Hookah Lounge' },
  { id: 'H3', status: 'reserved', capacity: 8, zone: 'VIP Lounge' },
  { id: 'H4', status: 'available', capacity: 6, zone: 'VIP Lounge' },
];

const statusColors = {
  available: 'bg-success',
  occupied: 'bg-danger',
  reserved: 'bg-warning text-dark',
  dirty: 'bg-secondary'
};

export default function TableManagement() {
  const [tables, setTables] = useState(initialTables);
  const [selectedZone, setSelectedZone] = useState('All');

  const cycleStatus = (id) => {
    const statuses = ['available', 'occupied', 'dirty', 'reserved'];
    setTables(prev => prev.map(t => {
      if (t.id === id) {
        const nextIndex = (statuses.indexOf(t.status) + 1) % statuses.length;
        return { ...t, status: statuses[nextIndex] };
      }
      return t;
    }));
  };

  const zones = ['All', ...new Set(tables.map(t => t.zone))];
  const filteredTables = selectedZone === 'All' ? tables : tables.filter(t => t.zone === selectedZone);

  // Calculate metrics
  const totalOccupied = tables.filter(t => t.status === 'occupied').length;
  const totalReserved = tables.filter(t => t.status === 'reserved').length;
  const totalAvailable = tables.filter(t => t.status === 'available').length;

  return (
    <div className="min-vh-100 bg-dark p-4">
      <div className="container-fluid">
        <header className="d-flex justify-content-between align-items-center mb-5 border-bottom border-secondary pb-4">
          <div>
            <h1 className="text-gold" style={{ fontFamily: 'var(--font-playfair)' }}>Table Management</h1>
            <p className="text-light-50 mb-0">Live Floor Plan & Status Dashboard (Mock Data Mode)</p>
          </div>
          <div className="d-flex gap-3">
            <div className="bg-glass px-4 py-2 rounded text-center border border-success">
              <div className="fs-3 text-success fw-bold">{totalAvailable}</div>
              <div className="small text-light-50 text-uppercase">Available</div>
            </div>
            <div className="bg-glass px-4 py-2 rounded text-center border border-danger">
              <div className="fs-3 text-danger fw-bold">{totalOccupied}</div>
              <div className="small text-light-50 text-uppercase">Occupied</div>
            </div>
            <div className="bg-glass px-4 py-2 rounded text-center border border-warning">
              <div className="fs-3 text-warning fw-bold">{totalReserved}</div>
              <div className="small text-light-50 text-uppercase">Reserved</div>
            </div>
          </div>
        </header>

        <div className="mb-4">
          <div className="btn-group">
            {zones.map(zone => (
              <button 
                key={zone}
                className={`btn ${selectedZone === zone ? 'btn-primary text-dark fw-bold' : 'btn-outline-light'}`}
                onClick={() => setSelectedZone(zone)}
              >
                {zone}
              </button>
            ))}
          </div>
        </div>

        <div className="row g-4">
          {filteredTables.map(table => (
            <div key={table.id} className="col-6 col-md-4 col-lg-3">
              <motion.div 
                layout
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => cycleStatus(table.id)}
                className={`card h-100 border-0 cursor-pointer ${statusColors[table.status]}`}
                style={{ cursor: 'pointer', transition: 'background-color 0.3s ease' }}
              >
                <div className="card-body d-flex flex-column align-items-center justify-content-center text-center p-5">
                  <h2 className="display-6 fw-bold mb-0">{table.id}</h2>
                  <div className="small text-uppercase fw-bold opacity-75 mt-2">{table.status}</div>
                  <div className="mt-3 opacity-75">
                    <small>Seats: {table.capacity}</small><br/>
                    <small>{table.zone}</small>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
        
        <div className="mt-5 text-center text-light-50 small">
          Click on any table to cycle through its statuses (Available &rarr; Occupied &rarr; Dirty &rarr; Reserved). 
          <br/> *Backend integration pending Firebase deployment.
        </div>
      </div>
    </div>
  );
}
