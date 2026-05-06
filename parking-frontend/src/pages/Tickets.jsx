import React, { useState, useEffect } from 'react';
import NeonCard from '../components/NeonCard';
import DataTable from '../components/DataTable';
import LoadingSpinner from '../components/LoadingSpinner';
import GlowButton from '../components/GlowButton';
import { getTickets } from '../services/api';

export default function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredTickets, setFilteredTickets] = useState([]);

  useEffect(() => {
    fetchTickets();
    const interval = setInterval(fetchTickets, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchTickets = async () => {
    try {
      const data = await getTickets();
      setTickets(data || []);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to load tickets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!searchTerm) {
      setFilteredTickets(tickets);
    } else {
      const term = searchTerm.toLowerCase();
      setFilteredTickets(
        tickets.filter(
          ticket =>
            ticket.plate.toLowerCase().includes(term) ||
            ticket.ticket_id.toString().includes(term)
        )
      );
    }
  }, [searchTerm, tickets]);

  const columns = [
    { key: 'ticket_id', label: 'Ticket ID' },
    { key: 'plate', label: 'License Plate' },
    { key: 'slot_id', label: 'Slot' },
    {
      key: 'entry_time',
      label: 'Entry Time',
      render: (value) => new Date(value).toLocaleTimeString(),
    },
  ];

  return (
    <div className="min-h-screen bg-neon-dark p-4 md:p-8">
      <div className="fixed inset-0 grid-pattern opacity-5 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-neon-cyan mb-2">Active Tickets</h1>
        <p className="text-neon-cyan/60 font-tech mb-8">
          {tickets.length} vehicle{tickets.length !== 1 ? 's' : ''} currently parked
        </p>

        <NeonCard glow="cyan" className="mb-6">
          <div className="space-y-4">
            <div className="flex gap-4 flex-col md:flex-row items-stretch md:items-center">
              <input
                type="text"
                placeholder="Search by plate or ticket ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 px-4 py-3 bg-neon-dark border-2 border-neon-cyan/50 text-neon-cyan font-tech rounded focus:border-neon-cyan focus:outline-none transition-colors placeholder:text-neon-cyan/30"
              />
              <GlowButton
                onClick={() => fetchTickets()}
                variant="secondary"
              >
                Refresh
              </GlowButton>
            </div>

            {error && (
              <div className="p-4 bg-neon-pink/20 border border-neon-pink/50 rounded text-neon-pink font-tech text-sm">
                {error}
              </div>
            )}
          </div>
        </NeonCard>

        <NeonCard glow="cyan">
          {loading ? (
            <LoadingSpinner message="Loading tickets..." />
          ) : filteredTickets.length === 0 ? (
            <div className="text-center py-12 text-neon-cyan/50 font-tech">
              {searchTerm ? 'No tickets found matching your search' : 'No active tickets'}
            </div>
          ) : (
            <DataTable columns={columns} data={filteredTickets} />
          )}
        </NeonCard>
      </div>
    </div>
  );
}
