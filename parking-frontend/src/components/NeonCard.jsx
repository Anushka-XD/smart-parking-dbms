import React from 'react';

export default function NeonCard({ children, className = '', glow = 'cyan', onClick }) {
  const glowClass = {
    cyan: 'shadow-neon border-neon-cyan/30',
    pink: 'shadow-neon-pink border-neon-pink/30',
    purple: 'shadow-neon-purple border-neon-purple/30',
  }[glow] || 'shadow-neon border-neon-cyan/30';

  return (
    <div
      onClick={onClick}
      className={`bg-neon-dark/60 backdrop-blur-md border rounded-lg p-6 transition-all duration-300 hover:scale-105 hover:shadow-lg ${glowClass} ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
