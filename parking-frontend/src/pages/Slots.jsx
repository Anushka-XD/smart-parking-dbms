import React, { useState, useEffect } from 'react';
import NeonCard from '../components/NeonCard';
import SlotGrid from '../components/SlotGrid';
import LoadingSpinner from '../components/LoadingSpinner';
import GlowButton from '../components/GlowButton';
import { getSlots } from '../services/api';

export default function Slots() {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedSlot, setSelectedSlot] = useState(null);

  useEffect(() => {
    fetchSlots();
    const interval = setInterval(fetchSlots, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchSlots = async () => {
    try {
      const data = await getSlots();
      setSlots(data || []);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to load slots');
    } finally {
      setLoading(false);
    }
  };

  const occupiedCount = slots.filter(s => s.is_occupied).length;
  const availableCount = slots.filter(s => !s.is_occupied).length;
  const occupancyPercent = slots.length > 0 ? Math.round((occupiedCount / slots.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-neon-dark p-4 md:p-8">
      <div className="fixed inset-0 grid-pattern opacity-5 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-neon-cyan mb-2">Parking Slots</h1>
          <p className="text-neon-cyan/60 font-tech">
            Real-time parking availability visualization
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-neon-pink/20 border border-neon-pink/50 rounded text-neon-pink font-tech">
            {error}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <StatCard label="Total Slots" value={slots.length} color="cyan" />
          <StatCard label="Available" value={availableCount} color="cyan" icon="✓" />
          <StatCard label="Occupied" value={occupiedCount} color="pink" icon="🚗" />
        </div>

        {/* Occupancy Meter */}
        <NeonCard glow="cyan" className="mb-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-neon-cyan font-tech font-bold">Overall Occupancy</h3>
              <span className="text-2xl font-bold text-neon-cyan">{occupancyPercent}%</span>
            </div>
            <div className="h-4 bg-neon-dark rounded-full overflow-hidden border border-neon-cyan/30">
              <div
                className="h-full bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink transition-all duration-500"
                style={{ width: `${occupancyPercent}%` }}
              />
            </div>
            <div className="flex justify-between text-neon-cyan/70 font-tech text-sm">
              <span>{availableCount} Available</span>
              <span>{occupiedCount} Occupied</span>
            </div>
          </div>
        </NeonCard>

        {/* Slot Grid */}
        <NeonCard glow="cyan" className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-neon-cyan">Slot Layout</h3>
            <GlowButton
              onClick={fetchSlots}
              variant="secondary"
              size="sm"
            >
              Refresh
            </GlowButton>
          </div>

          {loading ? (
            <LoadingSpinner message="Loading slots..." />
          ) : (
            <div className="space-y-6">
              <SlotGrid slots={slots} onSlotClick={setSelectedSlot} />

              {/* Legend */}
              <div className="border-t border-neon-cyan/20 pt-6">
                <div className="flex gap-8 flex-wrap">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-neon-dark border-2 border-neon-cyan/50 rounded" />
                    <span className="text-neon-cyan/70 font-tech text-sm">Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-neon-dark border-2 border-neon-pink/50 rounded shadow-neon-pink" />
                    <span className="text-neon-cyan/70 font-tech text-sm">Occupied</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </NeonCard>

        {/* Selected Slot Detail */}
        {selectedSlot && (
          <NeonCard glow="purple">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-neon-cyan font-tech font-bold mb-2">Slot #{selectedSlot.slot_id}</h3>
                <p className={`font-tech text-sm ${
                  selectedSlot.is_occupied ? 'text-neon-pink' : 'text-neon-cyan'
                }`}>
                  Status: {selectedSlot.is_occupied ? 'OCCUPIED' : 'AVAILABLE'}
                </p>
              </div>
              <button
                onClick={() => setSelectedSlot(null)}
                className="text-neon-cyan/50 hover:text-neon-pink transition-colors text-xl"
              >
                ✕
              </button>
            </div>
          </NeonCard>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, color, icon }) {
  const colorClass = {
    cyan: 'from-neon-cyan/20 to-neon-cyan/5 border-neon-cyan/30',
    pink: 'from-neon-pink/20 to-neon-pink/5 border-neon-pink/30',
    purple: 'from-neon-purple/20 to-neon-purple/5 border-neon-purple/30',
  }[color];

  const textColor = {
    cyan: 'text-neon-cyan',
    pink: 'text-neon-pink',
    purple: 'text-neon-purple',
  }[color];

  return (
    <div className={`bg-gradient-to-br ${colorClass} border rounded-lg p-4 backdrop-blur-md`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-neon-cyan/70 text-xs font-tech mb-1">{label}</p>
          <p className={`${textColor} text-2xl font-bold`}>{value}</p>
        </div>
        {icon && <span className="text-3xl opacity-20">{icon}</span>}
      </div>
    </div>
  );
}
