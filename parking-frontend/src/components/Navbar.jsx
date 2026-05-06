import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-neon-dark border-b border-neon-cyan/30 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-neon-cyan to-neon-purple rounded flex items-center justify-center group-hover:shadow-neon transition-all">
              <span className="text-neon-dark font-bold text-lg">P</span>
            </div>
            <span className="text-xl font-bold text-neon-cyan group-hover:text-neon-pink transition-colors">
              Smart Parking
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            <NavLink to="/" label="Dashboard" />
            <NavLink to="/entry" label="Entry" />
            <NavLink to="/exit" label="Exit" />
            <NavLink to="/tickets" label="Tickets" />
            <NavLink to="/slots" label="Slots" />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button className="p-2 text-neon-cyan hover:text-neon-pink hover:shadow-neon transition-all">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

function NavLink({ to, label }) {
  return (
    <Link
      to={to}
      className="text-neon-cyan hover:text-neon-pink transition-colors font-tech text-sm hover:shadow-neon px-3 py-2 rounded"
    >
      {label}
    </Link>
  );
}
