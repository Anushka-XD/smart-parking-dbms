import React from 'react';

export default function SlotGrid({ slots = [], onSlotClick }) {
  if (!slots || slots.length === 0) {
    return (
      <div className="w-full h-64 flex items-center justify-center bg-neon-dark/40 border border-neon-cyan/20 rounded-lg">
        <p className="text-neon-cyan/50 font-tech">No slot data available</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 md:grid-cols-5 gap-3">
      {slots.map((slot) => (
        <button
          key={slot.slot_id}
          onClick={() => onSlotClick?.(slot)}
          className={`
            aspect-square rounded-lg transition-all duration-300 font-tech font-bold text-sm
            flex items-center justify-center relative overflow-hidden
            ${slot.is_occupied
              ? 'bg-neon-dark border-2 border-neon-pink/50 text-neon-pink shadow-neon-pink hover:shadow-lg'
              : 'bg-neon-dark border-2 border-neon-cyan/50 text-neon-cyan shadow-neon hover:shadow-lg hover:scale-105'
            }
          `}
        >
          <div className="absolute inset-0 bg-gradient-to-br opacity-0 hover:opacity-10 transition-opacity" />
          <span className="relative z-10">{slot.slot_id}</span>
          <div className={`absolute inset-0 rounded-lg pointer-events-none transition-all duration-300 ${
            slot.is_occupied ? 'shadow-neon-pink' : 'shadow-neon'
          }`} />
        </button>
      ))}
    </div>
  );
}
