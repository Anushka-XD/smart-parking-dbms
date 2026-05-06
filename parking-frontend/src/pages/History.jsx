import React, { useState } from 'react';
import NeonCard from '../components/NeonCard';
import GlowButton from '../components/GlowButton';
import LoadingSpinner from '../components/LoadingSpinner';
import { getHistory } from '../services/api';

export default function History() {
  const [searchPlate, setSearchPlate] = useState('');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setError('');
    setHistory([]);
    setSearched(true);

    if (!searchPlate.trim()) {
      setError('Please enter a license plate');
      return;
    }

    try {
      setLoading(true);
      const data = await getHistory(searchPlate.toUpperCase());
      setHistory(data || []);
      if (data.length === 0) {
        setError('No history found for this vehicle');
      }
    } catch (err) {
      setError(err.message || 'Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neon-dark p-4 md:p-8">
      <div className="fixed inset-0 grid-pattern opacity-5 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-neon-cyan mb-2">Vehicle History</h1>
        <p className="text-neon-cyan/60 font-tech mb-8">Search parking history by license plate</p>

        {/* Search Form */}
        <NeonCard glow="cyan" className="mb-8">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="flex gap-4 flex-col md:flex-row">
              <input
                type="text"
                value={searchPlate}
                onChange={(e) => setSearchPlate(e.target.value.toUpperCase())}
                placeholder="Enter license plate (e.g., ABC-123)"
                maxLength="12"
                className="flex-1 px-4 py-3 bg-neon-dark border-2 border-neon-cyan/50 text-neon-cyan font-tech rounded focus:border-neon-cyan focus:outline-none transition-colors placeholder:text-neon-cyan/30"
              />
              <GlowButton
                type="submit"
                variant="primary"
                loading={loading}
              >
                Search History
              </GlowButton>
            </div>
          </form>
        </NeonCard>

        {/* Error Message */}
        {error && searched && (
          <NeonCard glow="pink" className="mb-8 !bg-neon-pink/10">
            <p className="text-neon-pink font-tech text-center">{error}</p>
          </NeonCard>
        )}

        {/* Results */}
        {searched && !loading && history.length > 0 && (
          <div className="space-y-4">
            <NeonCard glow="cyan">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-neon-cyan">
                  {searchPlate} - {history.length} Record{history.length !== 1 ? 's' : ''}
                </h2>
              </div>

              <div className="space-y-4">
                {history.map((record, idx) => (
                  <HistoryCard key={idx} record={record} index={idx} />
                ))}
              </div>
            </NeonCard>
          </div>
        )}

        {loading && <LoadingSpinner message="Searching history..." />}

        {!searched && (
          <NeonCard glow="purple" className="text-center py-12">
            <p className="text-neon-cyan/60 font-tech">
              Enter a license plate to view parking history
            </p>
          </NeonCard>
        )}
      </div>
    </div>
  );
}

function HistoryCard({ record, index }) {
  const entry = new Date(record.entry_time);
  const exit = new Date(record.exit_time);
  const duration = Math.round((exit - entry) / 60000);
  const hours = Math.floor(duration / 60);
  const minutes = duration % 60;

  return (
    <div className="border border-neon-cyan/30 rounded-lg p-4 hover:border-neon-cyan/60 transition-all">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 flex items-center justify-center bg-neon-cyan/20 rounded font-tech text-neon-cyan font-bold">
            {index + 1}
          </div>
          <span className="text-neon-cyan font-tech">Ticket #{record.ticket_id}</span>
        </div>
        <span className="text-neon-pink font-bold font-tech">${record.fee.toFixed(2)}</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        <HistoryDetail label="Slot" value={record.slot_id} />
        <HistoryDetail
          label="Entry"
          value={entry.toLocaleTimeString()}
        />
        <HistoryDetail
          label="Exit"
          value={exit.toLocaleTimeString()}
        />
        <HistoryDetail
          label="Duration"
          value={hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`}
        />
      </div>

      <div className="mt-3 pt-3 border-t border-neon-cyan/20">
        <p className="text-neon-cyan/50 text-xs font-tech">
          {entry.toLocaleDateString()} - {exit.toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}

function HistoryDetail({ label, value }) {
  return (
    <div>
      <p className="text-neon-cyan/50 font-tech text-xs mb-1">{label}</p>
      <p className="text-neon-cyan font-tech font-bold">{value}</p>
    </div>
  );
}
