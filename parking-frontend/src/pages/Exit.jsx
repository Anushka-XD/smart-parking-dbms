import React, { useState } from 'react';
import NeonCard from '../components/NeonCard';
import GlowButton from '../components/GlowButton';
import { exitVehicle } from '../services/api';

export default function Exit() {
  const [ticketId, setTicketId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [exitData, setExitData] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setExitData(null);

    if (!ticketId || isNaN(ticketId)) {
      setError('Please enter a valid ticket ID');
      return;
    }

    try {
      setLoading(true);
      const result = await exitVehicle(parseInt(ticketId));
      setExitData(result);
      setTicketId('');
    } catch (err) {
      setError(err.message || 'Exit processing failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neon-dark p-4 md:p-8">
      <div className="fixed inset-0 grid-pattern opacity-5 pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-neon-cyan mb-2 text-center">Vehicle Exit</h1>
        <p className="text-neon-cyan/60 font-tech text-center mb-8">Process vehicle checkout</p>

        <NeonCard glow="cyan">
          {exitData ? (
            <ExitReceiptCard
              data={exitData}
              onNew={() => setExitData(null)}
            />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-neon-cyan font-tech mb-2">
                  Ticket ID *
                </label>
                <input
                  type="number"
                  value={ticketId}
                  onChange={(e) => setTicketId(e.target.value)}
                  placeholder="Enter ticket ID"
                  className="w-full px-4 py-3 bg-neon-dark border-2 border-neon-cyan/50 text-neon-cyan font-tech rounded focus:border-neon-cyan focus:outline-none transition-colors placeholder:text-neon-cyan/30"
                />
              </div>

              {error && (
                <div className="p-4 bg-neon-pink/20 border border-neon-pink/50 rounded text-neon-pink font-tech text-sm">
                  {error}
                </div>
              )}

              <GlowButton
                type="submit"
                fullWidth
                loading={loading}
                variant="primary"
                size="lg"
              >
                Process Exit
              </GlowButton>
            </form>
          )}
        </NeonCard>
      </div>
    </div>
  );
}

function ExitReceiptCard({ data, onNew }) {
  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours === 0) return `${mins} min`;
    if (mins === 0) return `${hours}h`;
    return `${hours}h ${mins}m`;
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="inline-block p-4 bg-neon-cyan/20 rounded-full mb-4">
          <span className="text-5xl">🅿️</span>
        </div>
        <h2 className="text-2xl font-bold text-neon-cyan mb-2">Exit Receipt</h2>
        <p className="text-neon-cyan/60 font-tech">Vehicle checkout processed</p>
      </div>

      <div className="space-y-4 bg-neon-dark p-6 rounded border border-neon-cyan/30">
        <ReceiptRow label="Ticket ID" value={data.ticket_id} />
        <ReceiptRow label="Slot Number" value={data.slot_id} />
        <ReceiptRow
          label="Exit Time"
          value={new Date(data.exit_time).toLocaleTimeString()}
        />
        <ReceiptRow
          label="Duration"
          value={formatDuration(data.duration_minutes)}
        />
        <div className="border-t border-neon-cyan/30 my-4" />
        <ReceiptRow
          label="Amount Due"
          value={`$${data.fee.toFixed(2)}`}
          highlight
        />
      </div>

      <div className="p-4 bg-neon-purple/10 border border-neon-purple/30 rounded">
        <p className="text-neon-cyan font-tech text-sm text-center">
          Proceed to payment section to complete checkout
        </p>
      </div>

      <GlowButton
        onClick={onNew}
        fullWidth
        variant="secondary"
      >
        Process Another Exit
      </GlowButton>
    </div>
  );
}

function ReceiptRow({ label, value, highlight }) {
  return (
    <div className={`flex justify-between items-center font-tech ${
      highlight
        ? 'text-neon-pink text-lg font-bold'
        : 'text-neon-cyan/70'
    }`}>
      <span>{label}:</span>
      <span className={highlight ? 'text-neon-pink' : 'text-neon-cyan'}>
        {value}
      </span>
    </div>
  );
}
